import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function WindowFocus() {
  const [refetchOnFocus, setRefetchOnFocus] = useState(true);
  const [focusCount, setFocusCount] = useState(0);

  const { data: posts, isFetching, dataUpdatedAt } = useQuery({
    queryKey: ['posts-window-focus'],
    queryFn: async () => {
      setFocusCount((c) => c + 1);
      return getPosts();
    },
    refetchOnWindowFocus: refetchOnFocus,
    staleTime: 0, // Always stale so we can see refetch behavior
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 15 — Advanced</div>
        <h1 className="page-title">Window Focus Refetching</h1>
        <p className="page-description">
          TanStack Query otomatis refetch saat user kembali ke tab browser! Ini memastikan
          data selalu fresh — terutama saat user multi-tasking antar tab.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Cara Kerjanya</h3>
        <ul>
          <li><strong>Default: ON</strong> — refetch otomatis saat tab/window regains focus</li>
          <li>Hanya refetch jika data sudah stale (berdasarkan staleTime)</li>
          <li>Bisa di-disable per query atau globally di QueryClient</li>
          <li>Juga support <code>refetchOnReconnect</code> untuk internet reconnection</li>
          <li>Custom focus event bisa di-configure (misal untuk React Native)</li>
        </ul>
      </div>

      <CodeBlock title="WindowFocusRefetching.tsx">{`// Default behavior (ON)
useQuery({ queryKey: ['data'], queryFn: fetchData })
// Switch tab → kembali → refetch otomatis!

// Disable per query
useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  refetchOnWindowFocus: false, // 👈 OFF untuk query ini
})

// Disable globally
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
})

// 'always' mode — refetch even if data masih fresh
useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  refetchOnWindowFocus: 'always', // Ignore staleTime
})`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Coba Switch Tab!</div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
          🧪 <strong>Eksperimen:</strong> Buka tab lain, tunggu beberapa detik, lalu kembali ke tab ini.
          Lihat apakah data refetch!
        </p>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <button className={`btn ${refetchOnFocus ? 'btn-success' : 'btn-secondary'}`} onClick={() => setRefetchOnFocus(!refetchOnFocus)}>
            refetchOnWindowFocus: {refetchOnFocus ? '✅ ON' : '❌ OFF'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', fontSize: 12 }}>
          <span className="status-badge status-success">Fetch count: {focusCount}</span>
          {isFetching && <span className="status-badge status-loading"><span className="spinner" style={{ width: 12, height: 12 }} /> Refetching...</span>}
          {dataUpdatedAt && <span className="status-badge status-loading">Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}</span>}
        </div>

        <div className="item-list">
          {posts?.slice(0, 3).map((p) => (
            <div key={p.id} className="list-item">
              <div className="list-item-title">{p.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Window focus refetching ON by default — data otomatis fresh saat user kembali</li>
          <li>Hanya trigger jika data sudah stale — tidak wasteful</li>
          <li>Sangat berguna untuk dashboard, notification apps, dan real-time data</li>
          <li>Disable untuk data yang jarang berubah (static content, config)</li>
          <li>Juga support <code>refetchOnReconnect</code> untuk network recovery</li>
        </ul>
      </div>
    </div>
  );
}
