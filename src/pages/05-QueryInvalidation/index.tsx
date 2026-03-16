import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getPosts, getCommentsByPostId, createComment } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function QueryInvalidation() {
  const queryClient = useQueryClient();
  const [selectedPostId, setSelectedPostId] = useState<number>(1);
  const [newComment, setNewComment] = useState('');

  const { data: posts } = useQuery({ queryKey: ['posts'], queryFn: getPosts });

  const { data: comments, isFetching: commentsFetching } = useQuery({
    queryKey: ['comments', { postId: selectedPostId }],
    queryFn: () => getCommentsByPostId(selectedPostId),
  });

  const addComment = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      // Invalidate hanya comments untuk post ini
      queryClient.invalidateQueries({ queryKey: ['comments', { postId: selectedPostId }] });
      setNewComment('');
    },
  });

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ['comments'] }); // Partial match — semua comments
  };

  const invalidateExact = () => {
    queryClient.invalidateQueries({
      queryKey: ['comments', { postId: selectedPostId }],
      exact: true,
    });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 05 — Core</div>
        <h1 className="page-title">Query Invalidation</h1>
        <p className="page-description">
          Invalidation memberi tahu TanStack Query bahwa data sudah "basi" dan perlu di-refetch.
          Ini cara paling umum untuk keep data fresh setelah mutation.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Strategi Invalidation</h3>
        <ul>
          <li><strong>Partial Match:</strong> <code>invalidateQueries({'{ queryKey: ["comments"] }'})</code> — invalidate SEMUA query yang key-nya dimulai dengan "comments"</li>
          <li><strong>Exact Match:</strong> Tambah <code>exact: true</code> — hanya invalidate query dengan key yang persis sama</li>
          <li><strong>Predicate:</strong> Custom function untuk filter query mana yang mau di-invalidate</li>
          <li>Query yang ter-invalidate akan refetch otomatis jika sedang di-observe (ada komponen yang pakai)</li>
        </ul>
      </div>

      <CodeBlock title="QueryInvalidation.tsx">{`const queryClient = useQueryClient();

// Partial match — invalidate semua 'comments' queries
queryClient.invalidateQueries({ queryKey: ['comments'] })

// Exact match — hanya query dengan key persis ini
queryClient.invalidateQueries({ 
  queryKey: ['comments', { postId: 1 }], 
  exact: true 
})

// Setelah mutation berhasil — invalidate related queries
const mutation = useMutation({
  mutationFn: createComment,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['comments'] })
  },
})`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Comment System dengan Invalidation</div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          {posts?.map((p) => (
            <button
              key={p.id}
              className={`btn ${selectedPostId === p.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => setSelectedPostId(p.id)}
            >
              Post {p.id}
            </button>
          ))}
        </div>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">
              Comments untuk Post {selectedPostId}
              {commentsFetching && <span className="spinner" style={{ width: 12, height: 12, marginLeft: 8 }} />}
            </div>
            <div className="item-list" style={{ marginBottom: 12 }}>
              {comments?.map((c) => (
                <div key={c.id} className="list-item">
                  <div className="list-item-content">
                    <div>
                      <div className="list-item-title">{c.text}</div>
                      <div className="list-item-meta">— {c.author}</div>
                    </div>
                  </div>
                </div>
              ))}
              {comments?.length === 0 && (
                <p style={{ fontSize: 13, color: 'var(--text-muted)', padding: 12 }}>Belum ada comment</p>
              )}
            </div>

            <div className="form-row">
              <input
                className="input"
                placeholder="Tambah comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && newComment.trim() && addComment.mutate({ postId: selectedPostId, text: newComment.trim(), author: 'Shendy' })}
              />
              <button className="btn btn-primary btn-sm" onClick={() => newComment.trim() && addComment.mutate({ postId: selectedPostId, text: newComment.trim(), author: 'Shendy' })}>
                Send
              </button>
            </div>
          </div>

          <div>
            <div className="card-subtitle">Manual Invalidation Controls</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="btn btn-secondary" onClick={invalidateAll}>
                🔄 Invalidate ALL comments (partial match)
              </button>
              <button className="btn btn-secondary" onClick={invalidateExact}>
                🎯 Invalidate EXACT (post {selectedPostId} only)
              </button>
              <button className="btn btn-secondary" onClick={() => queryClient.invalidateQueries()}>
                💣 Invalidate EVERYTHING
              </button>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12 }}>
              Coba klik tombol di atas dan perhatikan spinner — query yang ter-invalidate akan refetch otomatis! 
              Buka DevTools console untuk lihat network requests.
            </p>
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><code>invalidateQueries</code> mark query sebagai stale dan trigger refetch</li>
          <li>Partial matching: <code>['comments']</code> matches <code>['comments', {'{ postId: 1 }'}]</code></li>
          <li>Gunakan <code>exact: true</code> untuk invalidate hanya query spesifik</li>
          <li>Best practice: invalidate di <code>onSuccess</code> callback mutation</li>
          <li>Query yang tidak di-observe (tidak ada komponen yang pakai) hanya di-mark stale, tidak refetch</li>
        </ul>
      </div>
    </div>
  );
}
