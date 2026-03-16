import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPostsWithError, getPostsSlow } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function RetryCancellation() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<'retry' | 'cancel'>('retry');

  // Retry demo — function that randomly fails
  const { data: retryData, isPending: retryPending, error: retryError, failureCount, failureReason, refetch: retryRefetch } = useQuery({
    queryKey: ['posts-retry-demo'],
    queryFn: getPostsWithError,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
    enabled: tab === 'retry',
  });

  // Cancel demo — slow query with AbortSignal
  const { data: cancelData, isFetching: cancelFetching, refetch: cancelRefetch } = useQuery({
    queryKey: ['posts-cancel-demo'],
    queryFn: ({ signal }) => getPostsSlow(signal),
    enabled: tab === 'cancel',
  });

  const handleCancel = () => {
    queryClient.cancelQueries({ queryKey: ['posts-cancel-demo'] });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 14 — Advanced</div>
        <h1 className="page-title">Retry & Cancellation</h1>
        <p className="page-description">
          TanStack Query auto-retry 3x secara default saat query gagal. Juga support
          cancellation via AbortSignal untuk menghentikan request yang tidak perlu.
        </p>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'retry' ? 'active' : ''}`} onClick={() => setTab('retry')}>Query Retries</button>
        <button className={`tab ${tab === 'cancel' ? 'active' : ''}`} onClick={() => setTab('cancel')}>Query Cancellation</button>
      </div>

      {tab === 'retry' ? (
        <>
          <div className="explanation">
            <h3>📖 Retry Configuration</h3>
            <ul>
              <li><strong>retry: 3</strong> (default) — Retry 3 kali sebelum menampilkan error</li>
              <li><strong>retry: boolean | number | function</strong> — Bisa custom per-status code</li>
              <li><strong>retryDelay:</strong> Exponential backoff default (1s, 2s, 4s... max 30s)</li>
              <li>Retry TIDAK terjadi di background refetch — hanya di initial fetch dan manual refetch</li>
            </ul>
          </div>

          <CodeBlock title="QueryRetries.tsx">{`useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  retry: 3,                         // Default: retry 3x
  retryDelay: (attempt) =>           // Exponential backoff
    Math.min(1000 * 2 ** attempt, 10000),
  
  // Custom retry logic
  retry: (failureCount, error) => {
    if (error.status === 404) return false; // Don't retry 404
    return failureCount < 3;
  },
})`}</CodeBlock>

          <div className="demo-area">
            <div className="demo-title">Live Demo — Random Failures with Retry</div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Query ini punya 70% chance gagal — lihat retry behavior!
            </p>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', fontSize: 12 }}>
              <span className="status-badge status-stale">Failure Count: {failureCount}</span>
              {failureReason && <span className="status-badge status-error">Reason: {(failureReason as Error).message}</span>}
              {retryPending && <span className="status-badge status-loading"><span className="spinner" style={{ width: 12, height: 12 }} /> Retrying...</span>}
            </div>

            {retryError && !retryPending ? (
              <div>
                <div className="error-message" style={{ marginBottom: 12 }}>
                  ❌ Failed after {failureCount} retries: {retryError.message}
                </div>
                <button className="btn btn-primary" onClick={() => retryRefetch()}>🔄 Try Again</button>
              </div>
            ) : retryData ? (
              <div>
                <p style={{ fontSize: 13, color: 'var(--success)', marginBottom: 12 }}>✅ Success! Loaded {retryData.length} posts after {failureCount} failures</p>
                <div className="item-list">
                  {retryData.slice(0, 3).map((p) => (
                    <div key={p.id} className="list-item"><div className="list-item-title">{p.title}</div></div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </>
      ) : (
        <>
          <div className="explanation">
            <h3>📖 Query Cancellation</h3>
            <ul>
              <li>Setiap query function menerima <code>signal</code> (AbortSignal) via context</li>
              <li>Pass <code>signal</code> ke fetch/axios untuk support cancellation</li>
              <li>Query otomatis cancel saat unmount atau invalidate</li>
              <li>Bisa manual cancel via <code>queryClient.cancelQueries()</code></li>
            </ul>
          </div>

          <CodeBlock title="QueryCancellation.tsx">{`// Pass signal ke fetcher
useQuery({
  queryKey: ['posts'],
  queryFn: ({ signal }) => {
    return axios.get('/posts', { signal }); // Axios with signal
    // atau: fetch('/posts', { signal })   // Fetch with signal
  },
});

// Manual cancel
queryClient.cancelQueries({ queryKey: ['posts'] });`}</CodeBlock>

          <div className="demo-area">
            <div className="demo-title">Live Demo — Slow Query with Cancel</div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Query ini sengaja lambat (2 detik delay). Coba cancel sebelum selesai!
            </p>

            <div className="btn-group" style={{ marginBottom: 16 }}>
              <button className="btn btn-primary" onClick={() => cancelRefetch()} disabled={cancelFetching}>
                {cancelFetching ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Fetching (2s)...</> : '🚀 Fetch (slow)'}
              </button>
              <button className="btn btn-danger" onClick={handleCancel} disabled={!cancelFetching}>
                ✋ Cancel Request
              </button>
            </div>

            {cancelData && !cancelFetching && (
              <div>
                <p style={{ fontSize: 13, color: 'var(--success)', marginBottom: 12 }}>✅ Loaded {cancelData.length} posts</p>
                <div className="item-list">
                  {cancelData.slice(0, 3).map((p) => (
                    <div key={p.id} className="list-item"><div className="list-item-title">{p.title}</div></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Default retry 3x dengan exponential backoff — good enough untuk kebanyakan kasus</li>
          <li>Bisa custom retry per-error type (misal: jangan retry 404)</li>
          <li>Selalu pass <code>signal</code> ke fetch/axios untuk proper cancellation</li>
          <li>Cancel otomatis terjadi saat komponen unmount atau query invalidate</li>
          <li>Manual cancel: <code>queryClient.cancelQueries({'{ queryKey }'})</code></li>
        </ul>
      </div>
    </div>
  );
}
