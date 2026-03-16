import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getProducts } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function PaginatedQueries() {
  const [page, setPage] = useState(1);
  const limit = 5;

  const { data, isPending, isFetching, isPlaceholderData } = useQuery({
    queryKey: ['products', 'paginated', page],
    queryFn: () => getProducts(page, limit),
    placeholderData: keepPreviousData,
  });

  const products = Array.isArray(data) ? data : (data as any)?.data ?? [];
  const totalPages = (data as any)?.pages ?? 5;

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 09 — Intermediate</div>
        <h1 className="page-title">Paginated Queries</h1>
        <p className="page-description">
          Pagination "just works" dengan memasukkan page number ke query key.
          Gunakan <code>placeholderData: keepPreviousData</code> agar tidak flicker saat ganti halaman.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Konsep</h3>
        <ul>
          <li>Setiap page = query key baru = cache entry baru</li>
          <li><strong>placeholderData: keepPreviousData</strong> — tampilkan data halaman sebelumnya sambil fetch halaman baru</li>
          <li><code>isPlaceholderData</code> = true saat data yang tampil masih dari halaman sebelumnya</li>
          <li>Ini memberikan smooth transition tanpa loading spinner setiap ganti halaman</li>
        </ul>
      </div>

      <CodeBlock title="PaginatedQueries.tsx">{`import { keepPreviousData } from '@tanstack/react-query';

const [page, setPage] = useState(1);

const { data, isPlaceholderData, isFetching } = useQuery({
  queryKey: ['products', 'paginated', page], // Page di key!
  queryFn: () => getProducts(page, 5),
  placeholderData: keepPreviousData, // 👈 Smooth transition!
});

// isPlaceholderData = true → data masih dari page sebelumnya
// Bisa dipakai untuk opacity/disabled state`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Paginated Products</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, fontSize: 12 }}>
          <span className="status-badge status-success">Page: {page}</span>
          {isPlaceholderData && <span className="status-badge status-stale">⏳ Showing previous data...</span>}
          {isFetching && <span className="status-badge status-loading"><span className="spinner" style={{ width: 12, height: 12 }} /> Fetching...</span>}
        </div>

        {isPending ? (
          <div className="loading-overlay"><span className="spinner" /> Loading...</div>
        ) : (
          <div style={{ opacity: isPlaceholderData ? 0.6 : 1, transition: 'opacity 0.2s' }}>
            <div className="item-list">
              {products.map((p: any) => (
                <div key={p.id} className="list-item">
                  <div className="list-item-content">
                    <div>
                      <div className="list-item-title">{p.name}</div>
                      <div className="list-item-meta">{p.category} • Stock: {p.stock}</div>
                    </div>
                  </div>
                  <div className="product-price">Rp {p.price.toLocaleString('id-ID')}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pagination">
          <button className="btn btn-secondary btn-sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            ← Prev
          </button>
          {[1, 2, 3, 4, 5].map((p) => (
            <button key={p} className={`btn ${page === p ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
          <button className="btn btn-secondary btn-sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={isPlaceholderData || page >= totalPages}>
            Next →
          </button>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Masukkan page ke query key: <code>['products', page]</code></li>
          <li><code>keepPreviousData</code> = tampilkan data lama sambil load data baru (no flicker!)</li>
          <li>Gunakan <code>isPlaceholderData</code> untuk visual feedback (opacity, disabled next button)</li>
          <li>Setiap page di-cache terpisah — kembali ke page sebelumnya = instant dari cache</li>
        </ul>
      </div>
    </div>
  );
}
