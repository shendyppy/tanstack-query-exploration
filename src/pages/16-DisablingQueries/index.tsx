import { useQuery, skipToken } from '@tanstack/react-query';
import { getPostById } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function DisablingQueries() {
  const [postId, setPostId] = useState<number | null>(null);
  const [useSkipToken, setUseSkipToken] = useState(false);

  // Method 1: enabled option
  const enabledQuery = useQuery({
    queryKey: ['post-disabled', postId],
    queryFn: () => getPostById(postId!),
    enabled: !useSkipToken && !!postId,
  });

  // Method 2: skipToken (type-safe)
  const skipTokenQuery = useQuery({
    queryKey: ['post-skiptoken', postId],
    queryFn: useSkipToken
      ? (postId ? () => getPostById(postId) : skipToken)
      : skipToken,
  });

  const activeQuery = useSkipToken ? skipTokenQuery : enabledQuery;

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 16 — Advanced</div>
        <h1 className="page-title">Disabling / Pausing Queries</h1>
        <p className="page-description">
          Kadang kita perlu query yang TIDAK otomatis fetch — misalnya menunggu input user
          atau toggle tertentu. Ada dua cara: <code>enabled</code> dan <code>skipToken</code>.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Kapan Pakai Apa?</h3>
        <ul>
          <li><strong>enabled: false</strong> — Query tidak auto-fetch. Bisa manual trigger via <code>refetch()</code></li>
          <li><strong>skipToken</strong> — Type-safe way to disable. Pass sebagai queryFn saat belum siap fetch</li>
          <li>Saat <code>enabled: false</code>, <code>status</code> akan tetap <code>pending</code> tapi <code>fetchStatus</code> jadi <code>idle</code></li>
          <li>Lazy queries: disabled by default, fetch saat user klik tombol via <code>refetch()</code></li>
        </ul>
      </div>

      <div className="tabs">
        <button className={`tab ${!useSkipToken ? 'active' : ''}`} onClick={() => setUseSkipToken(false)}>
          enabled option
        </button>
        <button className={`tab ${useSkipToken ? 'active' : ''}`} onClick={() => setUseSkipToken(true)}>
          skipToken
        </button>
      </div>

      {!useSkipToken ? (
        <CodeBlock title="EnabledOption.tsx">{`// Disabled sampai postId ada
useQuery({
  queryKey: ['post', postId],
  queryFn: () => getPostById(postId!),
  enabled: !!postId, // 👈 false → query tidak jalan
});

// Lazy query — fetch hanya saat user klik
const { refetch } = useQuery({
  queryKey: ['lazy-data'],
  queryFn: fetchData,
  enabled: false, // 👈 Tidak auto-fetch
});

<button onClick={() => refetch()}>Fetch Now</button>`}</CodeBlock>
      ) : (
        <CodeBlock title="SkipToken.tsx">{`import { skipToken } from '@tanstack/react-query';

// Type-safe disabling!
useQuery({
  queryKey: ['post', postId],
  queryFn: postId 
    ? () => getPostById(postId) 
    : skipToken, // 👈 Type-safe disabled
});

// TypeScript tahu bahwa query mungkin disabled
// Lebih aman dibanding enabled: false`}</CodeBlock>
      )}

      <div className="demo-area">
        <div className="demo-title">Live Demo — {useSkipToken ? 'skipToken' : 'enabled'}</div>

        <div style={{ marginBottom: 16 }}>
          <div className="card-subtitle">Select Post ID</div>
          <div className="btn-group">
            {[null, 1, 2, 3, 4, 5].map((id) => (
              <button
                key={id ?? 'none'}
                className={`btn ${postId === id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setPostId(id)}
              >
                {id ?? 'None'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, fontSize: 12 }}>
          <span className={`status-badge ${activeQuery.status === 'pending' ? 'status-loading' : 'status-success'}`}>
            status: {activeQuery.status}
          </span>
          <span className={`status-badge ${activeQuery.fetchStatus === 'fetching' ? 'status-loading' : 'status-success'}`}>
            fetchStatus: {activeQuery.fetchStatus}
          </span>
        </div>

        {!postId ? (
          <div className="loading-overlay" style={{ padding: 40 }}>
            👆 Select a Post ID to enable the query
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              Query is {useSkipToken ? 'skipped (skipToken)' : 'disabled (enabled: false)'}
            </div>
          </div>
        ) : activeQuery.isPending ? (
          <div className="loading-overlay"><span className="spinner" /></div>
        ) : activeQuery.data ? (
          <div className="card fade-in">
            <div className="card-title">{activeQuery.data.title}</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{activeQuery.data.body}</p>
          </div>
        ) : null}

        {/* Lazy query demo */}
        <hr className="section-divider" />
        <div className="card-subtitle">Lazy Query Demo</div>
        <LazyQueryDemo />
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><code>enabled: false</code> → query tidak auto-fetch, bisa manual <code>refetch()</code></li>
          <li><code>skipToken</code> → type-safe alternative, lebih disarankan untuk TypeScript projects</li>
          <li>Disabled query: <code>status = 'pending'</code> + <code>fetchStatus = 'idle'</code></li>
          <li>Lazy queries pattern: <code>enabled: false</code> + tombol yang call <code>refetch()</code></li>
          <li><code>isLoading = isPending && isFetching</code> — true hanya saat benar-benar fetch</li>
        </ul>
      </div>
    </div>
  );
}

function LazyQueryDemo() {
  const { data, refetch, isFetching, isPending } = useQuery({
    queryKey: ['lazy-posts'],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 1000));
      const res = await fetch('http://localhost:3001/posts');
      return res.json();
    },
    enabled: false,
  });

  return (
    <div>
      <button className="btn btn-primary btn-sm" onClick={() => refetch()} disabled={isFetching}>
        {isFetching ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Fetching...</> : '🚀 Fetch On Demand (Lazy)'}
      </button>
      {data && !isPending && (
        <p style={{ fontSize: 12, color: 'var(--success)', marginTop: 8 }}>
          ✅ Loaded {data.length} posts on demand!
        </p>
      )}
    </div>
  );
}
