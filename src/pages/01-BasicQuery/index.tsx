import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../../api/endpoints';
import CodeBlock from '../../components/CodeBlock';

export default function BasicQuery() {
  const { data: posts, isPending, error, isFetching, status, fetchStatus } = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 01 — Core</div>
        <h1 className="page-title">Basic Query (useQuery)</h1>
        <p className="page-description">
          <code>useQuery</code> adalah hook utama TanStack Query untuk fetching data. Hook ini mengembalikan
          state lengkap: data, loading, error, dan banyak lagi — semuanya otomatis.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Konsep</h3>
        <p>
          Sebuah query adalah dependency deklaratif terhadap sumber data asynchronous yang terikat pada
          <strong> unique key</strong>. Query akan otomatis:
        </p>
        <ul>
          <li>Fetch data saat komponen mount</li>
          <li>Cache hasilnya berdasarkan query key</li>
          <li>Return dari cache jika data masih fresh (belum stale)</li>
          <li>Refetch di background saat data sudah stale</li>
          <li>Handle loading & error states otomatis</li>
        </ul>
      </div>

      <CodeBlock title="BasicQuery.tsx">{`import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../api/endpoints';

function BasicQuery() {
  const { 
    data,       // Data hasil fetch
    isPending,  // true saat belum ada data (first load)
    error,      // Error object jika fetch gagal
    isFetching, // true saat sedang fetch (termasuk background)
    status,     // 'pending' | 'error' | 'success'
    fetchStatus // 'fetching' | 'paused' | 'idle'
  } = useQuery({
    queryKey: ['posts'],  // Unique key untuk cache
    queryFn: getPosts,    // Function yang return Promise
  });
}`}</CodeBlock>

      {/* Live Demo */}
      <div className="demo-area">
        <div className="demo-title">Live Demo — Fetching Posts</div>

        {/* Status Display */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <span className={`status-badge ${status === 'pending' ? 'status-loading' : status === 'error' ? 'status-error' : 'status-success'}`}>
            status: {status}
          </span>
          <span className={`status-badge ${fetchStatus === 'fetching' ? 'status-loading' : 'status-success'}`}>
            fetchStatus: {fetchStatus}
          </span>
          {isFetching && <span className="status-badge status-loading"><span className="spinner" style={{ width: 12, height: 12 }} /> background fetching...</span>}
        </div>

        {isPending ? (
          <div className="loading-overlay">
            <span className="spinner" />
            Loading posts...
          </div>
        ) : error ? (
          <div className="error-message">Error: {error.message}</div>
        ) : (
          <div className="item-list">
            {posts?.map((post) => (
              <div key={post.id} className="list-item">
                <div className="list-item-content">
                  <div>
                    <div className="list-item-title">{post.title}</div>
                    <div className="list-item-meta">by {post.author} • {post.createdAt} • ❤️ {post.likes}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><code>useQuery</code> butuh minimal 2 hal: <code>queryKey</code> dan <code>queryFn</code></li>
          <li><code>isPending</code> = true hanya saat pertama kali load (belum ada cached data)</li>
          <li><code>isFetching</code> = true setiap kali fetch terjadi (termasuk background refetch)</li>
          <li>Data di-cache otomatis berdasarkan <code>queryKey</code></li>
          <li>Navigasi ke halaman lain dan kembali — data langsung tampil dari cache!</li>
        </ul>
      </div>
    </div>
  );
}
