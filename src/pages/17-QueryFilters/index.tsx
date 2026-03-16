import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPosts, getTodos, getUsers, getProjects } from '../../api/endpoints';
import CodeBlock from '../../components/CodeBlock';

export default function QueryFilters() {
  const queryClient = useQueryClient();

  // Load multiple queries so we have cache to filter
  useQuery({ queryKey: ['posts'], queryFn: getPosts });
  useQuery({ queryKey: ['todos'], queryFn: getTodos });
  useQuery({ queryKey: ['users'], queryFn: getUsers });
  useQuery({ queryKey: ['projects'], queryFn: getProjects });

  const getQueryCache = () => {
    return queryClient.getQueryCache().getAll().map((query) => ({
      key: JSON.stringify(query.queryKey),
      state: query.state.status,
      fetchStatus: query.state.fetchStatus,
      dataUpdatedAt: query.state.dataUpdatedAt ? new Date(query.state.dataUpdatedAt).toLocaleTimeString() : 'N/A',
      isStale: query.isStale(),
    }));
  };

  const handleInvalidateByFilter = (type: string) => {
    switch (type) {
      case 'stale':
        queryClient.invalidateQueries({ stale: true });
        break;
      case 'active':
        queryClient.invalidateQueries({ type: 'active' });
        break;
      case 'inactive':
        queryClient.invalidateQueries({ type: 'inactive' });
        break;
      case 'all':
        queryClient.invalidateQueries();
        break;
      case 'posts-prefix':
        queryClient.invalidateQueries({ queryKey: ['posts'] });
        break;
    }
  };

  const handleRemoveByFilter = (type: string) => {
    switch (type) {
      case 'inactive':
        queryClient.removeQueries({ type: 'inactive' });
        break;
      case 'all':
        queryClient.removeQueries();
        break;
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 17 — Advanced</div>
        <h1 className="page-title">Query Filters</h1>
        <p className="page-description">
          Query Filters memungkinkan operasi batch pada multiple queries — invalidate, remove,
          cancel, atau refetch queries berdasarkan criteria tertentu.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Filter Options</h3>
        <ul>
          <li><strong>queryKey:</strong> Filter berdasarkan key (partial match by default)</li>
          <li><strong>type:</strong> <code>'active'</code> | <code>'inactive'</code> | <code>'all'</code></li>
          <li><strong>stale:</strong> Filter query yang stale/fresh</li>
          <li><strong>exact:</strong> Exact key matching (bukan partial)</li>
          <li><strong>predicate:</strong> Custom function untuk filter apapun</li>
        </ul>
      </div>

      <CodeBlock title="QueryFilters.tsx">{`// Invalidate semua query yang stale
queryClient.invalidateQueries({ stale: true })

// Invalidate hanya active queries (ada observer)
queryClient.invalidateQueries({ type: 'active' })

// Cancel semua queries dengan prefix
queryClient.cancelQueries({ queryKey: ['posts'] })

// Remove inactive queries dari cache
queryClient.removeQueries({ type: 'inactive' })

// Custom predicate
queryClient.invalidateQueries({
  predicate: (query) => 
    query.queryKey[0] === 'posts' && query.state.status === 'error'
})

// Refetch semua
queryClient.refetchQueries({ type: 'active' })`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Cache Inspector & Filter Operations</div>

        <div className="card-subtitle">Current Query Cache</div>
        <div className="item-list" style={{ marginBottom: 20 }}>
          {getQueryCache().map((q) => (
            <div key={q.key} className="list-item">
              <div className="list-item-content">
                <div>
                  <div className="list-item-title" style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{q.key}</div>
                  <div className="list-item-meta">
                    Status: {q.state} • Fetch: {q.fetchStatus} • Updated: {q.dataUpdatedAt}
                  </div>
                </div>
              </div>
              <span className={`status-badge ${q.isStale ? 'status-stale' : 'status-success'}`}>
                {q.isStale ? 'stale' : 'fresh'}
              </span>
            </div>
          ))}
        </div>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">Invalidate by Filter</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => handleInvalidateByFilter('stale')}>
                Invalidate Stale Queries
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleInvalidateByFilter('active')}>
                Invalidate Active Queries
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleInvalidateByFilter('posts-prefix')}>
                Invalidate "posts" prefix
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleInvalidateByFilter('all')}>
                Invalidate ALL
              </button>
            </div>
          </div>

          <div>
            <div className="card-subtitle">Remove from Cache</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn btn-danger btn-sm" onClick={() => handleRemoveByFilter('inactive')}>
                Remove Inactive Queries
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => handleRemoveByFilter('all')}>
                Remove ALL from Cache
              </button>
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
              ⚠️ Remove = hapus dari cache sepenuhnya
            </p>
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Filters: <code>queryKey</code>, <code>type</code>, <code>stale</code>, <code>exact</code>, <code>predicate</code></li>
          <li><code>type: 'active'</code> = queries yang sedang di-observe oleh komponen</li>
          <li><code>type: 'inactive'</code> = queries di cache tapi tidak ada komponen yang pakai</li>
          <li><code>removeQueries</code> = hapus dari cache, <code>invalidateQueries</code> = mark stale + refetch</li>
          <li>Predicate function bisa filter berdasarkan apapun — sangat flexible</li>
        </ul>
      </div>
    </div>
  );
}
