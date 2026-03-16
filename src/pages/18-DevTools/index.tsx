import CodeBlock from '../../components/CodeBlock';

export default function DevToolsPage() {
  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 18 — Advanced</div>
        <h1 className="page-title">React Query DevTools</h1>
        <p className="page-description">
          DevTools bawaan TanStack Query untuk inspect cache state, queries, dan mutations.
          Sangat membantu untuk debugging dan memahami cache behavior.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Apa itu DevTools?</h3>
        <ul>
          <li>Visual panel yang menampilkan semua queries dan cache state</li>
          <li>Bisa lihat query key, status, data, waktu update, observer count</li>
          <li>Bisa trigger manual refetch, invalidate, remove, dan reset query</li>
          <li>Secara default hanya muncul di <code>development</code> mode</li>
          <li>Auto-removed saat production build — no treeshaking needed!</li>
        </ul>
      </div>

      <CodeBlock title="Setup DevTools">{`// 1. Install
npm install @tanstack/react-query-devtools

// 2. Import dan tambahkan di App.tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourApp />
      
      {/* 👇 Tambahkan ini! */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

// DevTools otomatis hilang saat production build!`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">DevTools sudah aktif di app ini!</div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
          Lihat tombol <strong>🌸 TanStack</strong> di pojok kiri bawah layar — klik untuk buka DevTools!
        </p>

        <div className="grid-2">
          <div className="card">
            <div className="card-title">🔍 Yang Bisa Kamu Lihat</div>
            <ul style={{ listStyle: 'none', fontSize: 13, color: 'var(--text-secondary)' }}>
              <li style={{ padding: '4px 0' }}>📋 Semua query keys yang ada di cache</li>
              <li style={{ padding: '4px 0' }}>🟢 Status: fresh, stale, fetching, paused, inactive</li>
              <li style={{ padding: '4px 0' }}>📊 Data yang tersimpan di setiap query</li>
              <li style={{ padding: '4px 0' }}>⏰ Waktu terakhir update (dataUpdatedAt)</li>
              <li style={{ padding: '4px 0' }}>👀 Jumlah observer (komponen yang subscribe)</li>
              <li style={{ padding: '4px 0' }}>🔄 Manual trigger: Refetch, Invalidate, Remove, Reset</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-title">💡 Tips Debugging</div>
            <ul style={{ listStyle: 'none', fontSize: 13, color: 'var(--text-secondary)' }}>
              <li style={{ padding: '4px 0' }}>1. Buka DevTools → lihat query list</li>
              <li style={{ padding: '4px 0' }}>2. Klik query → lihat detail (data, status, observers)</li>
              <li style={{ padding: '4px 0' }}>3. Navigasi antar halaman → lihat cache grow</li>
              <li style={{ padding: '4px 0' }}>4. Tunggu gcTime → lihat inactive queries hilang</li>
              <li style={{ padding: '4px 0' }}>5. Switch tab → lihat refetchOnWindowFocus in action</li>
              <li style={{ padding: '4px 0' }}>6. Use "Actions" untuk manual invalidate/refetch</li>
            </ul>
          </div>
        </div>
      </div>

      <CodeBlock title="DevTools Options">{`<ReactQueryDevtools
  initialIsOpen={false}     // Buka/tutup saat mount
  buttonPosition="bottom-left" // Posisi toggle button
  position="bottom"            // Posisi panel
/>

// Untuk Embedded mode (selalu tampil, tanpa floating):
import { ReactQueryDevtools } from 
  '@tanstack/react-query-devtools/production'

// Untuk Production debugging (manually imported):
import { ReactQueryDevtools } from 
  '@tanstack/react-query-devtools/build/modern/production.js'`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">🧪 Coba Sekarang!</div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
          <ol style={{ paddingLeft: 20, lineHeight: 2 }}>
            <li>Klik tombol <strong>TanStack</strong> di pojok kiri bawah</li>
            <li>Explore semua queries yang sudah kamu kunjungi dari Module 1-17</li>
            <li>Klik query → lihat data, observers, dan timing</li>
            <li>Coba klik "Invalidate" atau "Refetch" di Actions panel</li>
            <li>Perhatikan bagaimana cache berubah secara real-time!</li>
          </ol>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>DevTools = essential tool untuk development dengan TanStack Query</li>
          <li>Auto-excluded di production — zero impact pada bundle size</li>
          <li>Bisa inspect cache, trigger actions, dan debug query behavior</li>
          <li>Navigasi semua module di app ini dan lihat cache grow di DevTools!</li>
          <li>Production debugging bisa pakai manual import dari <code>/production</code> path</li>
        </ul>
      </div>
    </div>
  );
}
