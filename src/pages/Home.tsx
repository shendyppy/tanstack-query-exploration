import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-container fade-in">
      <div className="home-hero">
        <span className="home-hero-emoji">⚡</span>
        <h1>TanStack Query Exploration</h1>
        <p>
          Panduan lengkap dan interaktif untuk mempelajari semua fitur TanStack Query —
          dari yang paling dasar sampai advanced. Siap untuk sharing session! 🚀
        </p>
      </div>

      {/* Why TanStack Query */}
      <div className="explanation" style={{ marginBottom: 28 }}>
        <h3>🤔 Kenapa Harus TanStack Query?</h3>
        <p>
          Sebagai Frontend Developer, kita sering berurusan dengan <strong>server state</strong> — data yang
          berasal dari API/backend. Masalahnya, mengelola server state dengan <code>useEffect</code> +{' '}
          <code>useState</code> itu ribet dan rawan bug:
        </p>
        <ul>
          <li>Loading state manual di setiap komponen</li>
          <li>Error handling yang repetitif</li>
          <li>Tidak ada caching — setiap mount = fetch ulang</li>
          <li>Race condition saat navigasi cepat</li>
          <li>Stale data tanpa mekanisme refetch otomatis</li>
          <li>Duplikasi request untuk data yang sama</li>
        </ul>
      </div>

      {/* Comparison */}
      <div className="comparison">
        <div className="comparison-side comparison-bad">
          <div className="comparison-label">❌ Traditional Approach</div>
          <div className="code-block" style={{ margin: 0 }}>
            <pre>{`const [data, setData] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

useEffect(() => {
  let cancelled = false
  setLoading(true)
  fetch('/api/posts')
    .then(res => res.json())
    .then(data => {
      if (!cancelled) {
        setData(data)
        setLoading(false)
      }
    })
    .catch(err => {
      if (!cancelled) {
        setError(err)
        setLoading(false)
      }
    })
  return () => { cancelled = true }
}, [])`}</pre>
          </div>
        </div>
        <div className="comparison-side comparison-good">
          <div className="comparison-label">✅ TanStack Query</div>
          <div className="code-block" style={{ margin: 0 }}>
            <pre>{`const { data, isPending, error } = 
  useQuery({
    queryKey: ['posts'],
    queryFn: () => 
      fetch('/api/posts')
        .then(res => res.json()),
  })

// That's it! ✨
// Auto caching ✓
// Auto refetch ✓
// Deduplication ✓
// Error handling ✓
// Loading states ✓
// Background updates ✓
// Garbage collection ✓`}</pre>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
        🎯 Benefits untuk Project Kita
      </h2>
      <div className="feature-grid">
        <div className="feature-card">
          <span className="feature-card-icon">🚀</span>
          <h3>Auto Caching</h3>
          <p>Data di-cache otomatis. Navigasi antar halaman tanpa loading ulang — instant!</p>
        </div>
        <div className="feature-card">
          <span className="feature-card-icon">🔄</span>
          <h3>Smart Refetching</h3>
          <p>Refetch otomatis saat window focus, reconnect, atau interval. Data selalu fresh.</p>
        </div>
        <div className="feature-card">
          <span className="feature-card-icon">⚡</span>
          <h3>Optimistic Updates</h3>
          <p>UI update langsung sebelum server merespons. UX terasa instan untuk user.</p>
        </div>
        <div className="feature-card">
          <span className="feature-card-icon">📄</span>
          <h3>Pagination & Infinite Scroll</h3>
          <p>Built-in support untuk paginated dan infinite queries. Smooth experience.</p>
        </div>
        <div className="feature-card">
          <span className="feature-card-icon">🛠️</span>
          <h3>DevTools</h3>
          <p>Visual DevTools untuk inspect cache, queries, dan mutations. Debug jadi gampang.</p>
        </div>
        <div className="feature-card">
          <span className="feature-card-icon">🧹</span>
          <h3>Less Boilerplate</h3>
          <p>Hapus ratusan baris useState + useEffect. Code jadi bersih dan maintainable.</p>
        </div>
      </div>

      {/* Quick Start */}
      <div className="key-takeaways" style={{ marginTop: 32 }}>
        <h3>🗺️ Roadmap Belajar</h3>
        <ul>
          <li><strong>Core (Module 1-6):</strong> Dasar-dasar — query, mutations, invalidation</li>
          <li><strong>Intermediate (Module 7-12):</strong> Pattern lanjutan — parallel, pagination, optimistic</li>
          <li><strong>Advanced (Module 13-18):</strong> Power features — retry, cancellation, filters, devtools</li>
        </ul>
      </div>

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Link to="/01-basic-query" className="btn btn-primary" style={{ fontSize: 15, padding: '12px 28px' }}>
          Mulai Belajar → Module 1
        </Link>
      </div>
    </div>
  );
}
