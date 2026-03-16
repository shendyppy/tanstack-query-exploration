import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function ImportantDefaults() {
  const [staleTime, setStaleTime] = useState(0);
  const [gcTime, setGcTime] = useState(300000);
  const [refetchOnWindowFocus, setRefetchOnWindowFocus] = useState(true);
  const [retry, setRetry] = useState(3);

  const { data: posts, isPending, isFetching, dataUpdatedAt } = useQuery({
    queryKey: ['posts-defaults-demo', staleTime, gcTime],
    queryFn: getPosts,
    staleTime,
    gcTime,
    refetchOnWindowFocus,
    retry,
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 06 — Core</div>
        <h1 className="page-title">Important Defaults</h1>
        <p className="page-description">
          TanStack Query punya default config yang "aggressive but sane". Memahami default ini 
          penting agar tidak bingung kenapa data refetch terus atau kenapa cache hilang.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Default Configuration</h3>
        <ul>
          <li><strong>staleTime: 0</strong> — Data langsung dianggap stale setelah fetch. Artinya, setiap kali komponen mount, data akan di-refetch di background</li>
          <li><strong>gcTime: 5 menit (300000ms)</strong> — Data di cache akan di-garbage collect setelah 5 menit tidak dipakai (tidak ada observer)</li>
          <li><strong>refetchOnWindowFocus: true</strong> — Refetch otomatis saat user kembali ke tab browser</li>
          <li><strong>refetchOnReconnect: true</strong> — Refetch otomatis saat internet reconnect</li>
          <li><strong>retry: 3</strong> — Otomatis retry 3 kali saat fetch gagal</li>
          <li><strong>refetchOnMount: true</strong> — Refetch saat komponen mount jika data stale</li>
        </ul>
      </div>

      <CodeBlock title="ImportantDefaults.tsx">{`// Default values (yang sering bikin bingung pemula!)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,              // Data langsung stale
      gcTime: 5 * 60 * 1000,     // Cache 5 menit
      refetchOnWindowFocus: true, // Refetch saat tab aktif
      refetchOnReconnect: true,  // Refetch saat reconnect
      retry: 3,                  // Retry 3x saat gagal
      refetchOnMount: true,      // Refetch saat mount (jika stale)
    },
  },
})

// Override per-query
useQuery({
  queryKey: ['posts'],
  queryFn: getPosts,
  staleTime: 60_000,        // Fresh selama 1 menit
  gcTime: 10 * 60 * 1000,   // Cache 10 menit
  refetchOnWindowFocus: false,
})`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Experiment dengan Defaults</div>

        {/* Controls */}
        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="card-subtitle">staleTime</div>
            <select className="select" value={staleTime} onChange={(e) => setStaleTime(Number(e.target.value))}>
              <option value={0}>0ms (default — langsung stale)</option>
              <option value={10000}>10 detik</option>
              <option value={30000}>30 detik</option>
              <option value={60000}>1 menit</option>
              <option value={300000}>5 menit</option>
              <option value={Infinity}>Infinity (never stale)</option>
            </select>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              Berapa lama data dianggap "fresh" setelah fetch
            </p>
          </div>
          <div className="card">
            <div className="card-subtitle">gcTime</div>
            <select className="select" value={gcTime} onChange={(e) => setGcTime(Number(e.target.value))}>
              <option value={0}>0ms (langsung hapus dari cache)</option>
              <option value={30000}>30 detik</option>
              <option value={300000}>5 menit (default)</option>
              <option value={600000}>10 menit</option>
            </select>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              Berapa lama cache disimpan setelah tidak ada observer
            </p>
          </div>
          <div className="card">
            <div className="card-subtitle">refetchOnWindowFocus</div>
            <button className={`btn ${refetchOnWindowFocus ? 'btn-success' : 'btn-secondary'} btn-sm`} onClick={() => setRefetchOnWindowFocus(!refetchOnWindowFocus)}>
              {refetchOnWindowFocus ? '✅ ON (default)' : '❌ OFF'}
            </button>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              Coba switch tab dan kembali — lihat apakah refetch!
            </p>
          </div>
          <div className="card">
            <div className="card-subtitle">retry</div>
            <select className="select" value={retry} onChange={(e) => setRetry(Number(e.target.value))}>
              <option value={0}>0 (no retry)</option>
              <option value={1}>1</option>
              <option value={3}>3 (default)</option>
              <option value={5}>5</option>
            </select>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              Berapa kali retry saat fetch gagal
            </p>
          </div>
        </div>

        {/* Status */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', fontSize: 12 }}>
          <span className="status-badge status-success">staleTime: {staleTime === Infinity ? '∞' : `${staleTime}ms`}</span>
          <span className="status-badge status-loading">gcTime: {gcTime}ms</span>
          {isFetching && <span className="status-badge status-loading"><span className="spinner" style={{ width: 12, height: 12 }} /> Fetching...</span>}
          {dataUpdatedAt && <span className="status-badge status-success">Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}</span>}
        </div>

        {/* Data */}
        {isPending ? (
          <div className="loading-overlay"><span className="spinner" /> Loading...</div>
        ) : (
          <div className="item-list">
            {posts?.slice(0, 3).map((p) => (
              <div key={p.id} className="list-item">
                <div className="list-item-title">{p.title}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><strong>staleTime: 0</strong> artinya SETIAP mount = background refetch (ini default!)</li>
          <li>Set <code>staleTime</code> yang masuk akal untuk data yang jarang berubah (misal 1-5 menit)</li>
          <li><code>gcTime</code> harus lebih besar dari <code>staleTime</code> agar cache berguna</li>
          <li><code>refetchOnWindowFocus: true</code> sangat bagus untuk data yang sering berubah</li>
          <li>Bisa set defaults di level <code>QueryClient</code> lalu override per-query</li>
        </ul>
      </div>
    </div>
  );
}
