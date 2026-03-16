import { useQuery } from '@tanstack/react-query';
import { getPosts, getPostById, getCommentsByPostId } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function QueryKeys() {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  // Simple key
  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
  });

  // Key with variable
  const { data: post, isPending: postLoading } = useQuery({
    queryKey: ['posts', selectedPostId],
    queryFn: () => getPostById(selectedPostId!),
    enabled: !!selectedPostId,
  });

  // Key with object
  const { data: comments } = useQuery({
    queryKey: ['comments', { postId: selectedPostId }],
    queryFn: () => getCommentsByPostId(selectedPostId!),
    enabled: !!selectedPostId,
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 02 — Core</div>
        <h1 className="page-title">Query Keys</h1>
        <p className="page-description">
          Query keys adalah inti dari caching di TanStack Query. Setiap query di-identifikasi 
          secara unik oleh key-nya. Key harus berupa Array dan bisa sederhana atau kompleks.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Tipe-tipe Query Key</h3>
        <ul>
          <li><strong>Simple Key:</strong> <code>['posts']</code> — untuk data yang tidak punya variasi</li>
          <li><strong>Key with Variable:</strong> <code>['posts', postId]</code> — untuk data spesifik per ID</li>
          <li><strong>Key with Object:</strong> <code>['posts', {'{ filter, sort }'}]</code> — untuk query dengan parameter</li>
          <li><strong>Deterministic Hashing:</strong> <code>['posts', {'{ a: 1, b: 2 }'}]</code> sama dengan <code>['posts', {'{ b: 2, a: 1 }'}]</code></li>
        </ul>
      </div>

      <CodeBlock title="QueryKeys.tsx">{`// 1. Simple Key — semua posts
useQuery({ queryKey: ['posts'], queryFn: getPosts })

// 2. Key with Variable — post spesifik
useQuery({ queryKey: ['posts', postId], queryFn: () => getPostById(postId) })

// 3. Key with Object — filtered data
useQuery({ queryKey: ['comments', { postId }], queryFn: () => getCommentsByPostId(postId) })

// Key di-hash secara deterministic!
// ['posts', { a: 1, b: 2 }] === ['posts', { b: 2, a: 1 }] ✅`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Click post untuk lihat detail & comments</div>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">All Posts (key: ['posts'])</div>
            <div className="item-list">
              {posts?.map((p) => (
                <div
                  key={p.id}
                  className="list-item"
                  style={{ cursor: 'pointer', borderColor: selectedPostId === p.id ? 'var(--accent-primary)' : undefined }}
                  onClick={() => setSelectedPostId(p.id)}
                >
                  <div className="list-item-content">
                    <div className="list-item-title">{p.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {selectedPostId ? (
              postLoading ? (
                <div className="loading-overlay"><span className="spinner" /> Loading...</div>
              ) : post ? (
                <div>
                  <div className="card-subtitle">Post Detail (key: ['posts', {selectedPostId}])</div>
                  <div className="card" style={{ marginBottom: 12 }}>
                    <div className="card-title">{post.title}</div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{post.body}</p>
                    <div className="list-item-meta" style={{ marginTop: 8 }}>by {post.author}</div>
                  </div>

                  <div className="card-subtitle">
                    Comments (key: ['comments', {'{'} postId: {selectedPostId} {'}'}])
                  </div>
                  {comments?.length ? (
                    <div className="item-list">
                      {comments.map((c) => (
                        <div key={c.id} className="list-item">
                          <div className="list-item-content">
                            <div>
                              <div className="list-item-title">{c.text}</div>
                              <div className="list-item-meta">— {c.author}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No comments yet</p>
                  )}
                </div>
              ) : null
            ) : (
              <div className="loading-overlay" style={{ padding: 60 }}>
                👈 Pilih post untuk melihat detail
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Query key HARUS berupa Array: <code>['posts']</code> bukan <code>'posts'</code></li>
          <li>Kalau query function depend pada variable, masukkan ke query key</li>
          <li>Object di dalam key di-hash secara deterministic (urutan property tidak masalah)</li>
          <li>Key yang berbeda = cache entry yang berbeda</li>
          <li>Pilih key structure yang konsisten di seluruh app untuk kemudahan invalidation</li>
        </ul>
      </div>
    </div>
  );
}
