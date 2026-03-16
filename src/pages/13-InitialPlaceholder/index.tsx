import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPostById, getPosts } from '../../api/endpoints';
import type { Post } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function InitialPlaceholder() {
  const [tab, setTab] = useState<'initial' | 'placeholder'>('initial');
  const queryClient = useQueryClient();

  // Pre-fetch posts for cache
  useQuery({ queryKey: ['posts'], queryFn: getPosts });

  // initialData example — data is treated as "real"
  const { data: postInitial, isPending: initialPending, isStale: initialStale } = useQuery({
    queryKey: ['post-initial', 1],
    queryFn: () => getPostById(1),
    initialData: () => {
      return queryClient.getQueryData<Post[]>(['posts'])?.find((p) => p.id === 1);
    },
    initialDataUpdatedAt: () => queryClient.getQueryState(['posts'])?.dataUpdatedAt,
  });

  // placeholderData example — data is NOT cached
  const { data: postPlaceholder, isPending: placeholderPending, isPlaceholderData } = useQuery({
    queryKey: ['post-placeholder', 2],
    queryFn: () => getPostById(2),
    placeholderData: () => {
      return queryClient.getQueryData<Post[]>(['posts'])?.find((p) => p.id === 2);
    },
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 13 — Advanced</div>
        <h1 className="page-title">Initial & Placeholder Data</h1>
        <p className="page-description">
          Keduanya memberikan data sebelum fetch selesai, tapi bekerja sangat berbeda.
          Memahami perbedaannya crucial untuk caching strategy yang tepat.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Perbedaan Key</h3>
        <ul>
          <li><strong>initialData:</strong> Data DISIMPAN di cache. Query dianggap sudah punya data. Bisa di-set staleTime</li>
          <li><strong>placeholderData:</strong> Data TIDAK disimpan di cache. Hanya untuk ditampilkan sementara</li>
          <li>initialData → <code>isPending = false</code> langsung, isStale tergantung staleTime</li>
          <li>placeholderData → <code>isPlaceholderData = true</code> sampai real data datang</li>
        </ul>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'initial' ? 'active' : ''}`} onClick={() => setTab('initial')}>initialData</button>
        <button className={`tab ${tab === 'placeholder' ? 'active' : ''}`} onClick={() => setTab('placeholder')}>placeholderData</button>
      </div>

      {tab === 'initial' ? (
        <>
          <CodeBlock title="InitialData.tsx">{`// initialData dari cache parent
useQuery({
  queryKey: ['post', postId],
  queryFn: () => getPostById(postId),
  initialData: () => {
    // Ambil dari cache 'posts' yang sudah ada
    return queryClient.getQueryData(['posts'])
      ?.find(p => p.id === postId);
  },
  initialDataUpdatedAt: () => {
    // Kapan 'posts' terakhir update? Untuk staleTime calculation
    return queryClient.getQueryState(['posts'])?.dataUpdatedAt;
  },
});
// isPending = false langsung (data "real" dari cache)
// Data DISIMPAN ke cache query ini`}</CodeBlock>

          <div className="demo-area">
            <div className="demo-title">Live Demo — initialData dari Cache</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, fontSize: 12 }}>
              <span className={`status-badge ${initialPending ? 'status-loading' : 'status-success'}`}>
                isPending: {String(initialPending)}
              </span>
              <span className={`status-badge ${initialStale ? 'status-stale' : 'status-success'}`}>
                isStale: {String(initialStale)}
              </span>
            </div>
            {postInitial && (
              <div className="card">
                <div className="card-title">{postInitial.title}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{postInitial.body}</p>
                <div className="list-item-meta" style={{ marginTop: 8 }}>by {postInitial.author}</div>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <CodeBlock title="PlaceholderData.tsx">{`useQuery({
  queryKey: ['post', postId],
  queryFn: () => getPostById(postId),
  placeholderData: () => {
    return queryClient.getQueryData(['posts'])
      ?.find(p => p.id === postId);
  },
});
// isPlaceholderData = true sampai real data datang
// Data TIDAK disimpan ke cache query ini
// Cocok untuk "preview" sebelum detail ter-load`}</CodeBlock>

          <div className="demo-area">
            <div className="demo-title">Live Demo — placeholderData</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, fontSize: 12 }}>
              <span className={`status-badge ${placeholderPending ? 'status-loading' : 'status-success'}`}>
                isPending: {String(placeholderPending)}
              </span>
              <span className={`status-badge ${isPlaceholderData ? 'status-stale' : 'status-success'}`}>
                isPlaceholderData: {String(isPlaceholderData)}
              </span>
            </div>
            {postPlaceholder && (
              <div className="card" style={{ opacity: isPlaceholderData ? 0.6 : 1 }}>
                <div className="card-title">{postPlaceholder.title}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{postPlaceholder.body}</p>
                <div className="list-item-meta" style={{ marginTop: 8 }}>by {postPlaceholder.author}</div>
                {isPlaceholderData && <p style={{ fontSize: 11, color: 'var(--warning)', marginTop: 8 }}>⏳ Showing placeholder...</p>}
              </div>
            )}
          </div>
        </>
      )}

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><code>initialData</code> = data nyata, di-cache, mempengaruhi staleTime</li>
          <li><code>placeholderData</code> = data sementara, TIDAK di-cache, hanya untuk tampilan</li>
          <li>Gunakan <code>initialDataUpdatedAt</code> agar staleTime dihitung dari waktu yang benar</li>
          <li><code>initialData</code> cocok saat data dari cache parent bisa dianggap "real enough"</li>
          <li><code>placeholderData</code> cocok untuk skeleton / preview sebelum detail fetch selesai</li>
        </ul>
      </div>
    </div>
  );
}
