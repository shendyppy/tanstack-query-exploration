import { useInfiniteQuery } from '@tanstack/react-query';
import { getProductsInfinite } from '../../api/endpoints';
import CodeBlock from '../../components/CodeBlock';

export default function InfiniteQueries() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    error,
  } = useInfiniteQuery({
    queryKey: ['products', 'infinite'],
    queryFn: ({ pageParam }) => getProductsInfinite(pageParam, 6),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const allProducts = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 10 — Intermediate</div>
        <h1 className="page-title">Infinite Queries</h1>
        <p className="page-description">
          <code>useInfiniteQuery</code> untuk "Load More" dan infinite scroll patterns.
          Data dari setiap page terakumulasi secara otomatis.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Konsep</h3>
        <ul>
          <li><strong>initialPageParam:</strong> Parameter awal (biasanya page 1 atau cursor pertama)</li>
          <li><strong>getNextPageParam:</strong> Function yang menentukan parameter untuk page berikutnya dari response terakhir</li>
          <li><strong>fetchNextPage():</strong> Trigger fetch page berikutnya</li>
          <li><strong>hasNextPage:</strong> Boolean — true jika masih ada page lagi</li>
          <li>Data disimpan sebagai <code>data.pages[]</code> — array of page results</li>
        </ul>
      </div>

      <CodeBlock title="InfiniteQueries.tsx">{`const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useInfiniteQuery({
  queryKey: ['products', 'infinite'],
  queryFn: ({ pageParam }) => fetchProducts(pageParam, 6),
  initialPageParam: 1,
  getNextPageParam: (lastPage) => lastPage.nextCursor,
});

// Flatten semua pages jadi satu array
const allProducts = data?.pages.flatMap(page => page.data) ?? [];

// Load more
<button onClick={() => fetchNextPage()} disabled={!hasNextPage}>
  {isFetchingNextPage ? 'Loading...' : 'Load More'}
</button>`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Infinite Product List</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, fontSize: 12 }}>
          <span className="status-badge status-success">Loaded: {allProducts.length} products</span>
          <span className="status-badge status-loading">Pages: {data?.pages.length ?? 0}</span>
          {hasNextPage && <span className="status-badge status-stale">More available</span>}
        </div>

        {isPending ? (
          <div className="loading-overlay"><span className="spinner" /> Loading...</div>
        ) : error ? (
          <div className="error-message">{error.message}</div>
        ) : (
          <>
            <div className="grid-3">
              {allProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">Rp {product.price.toLocaleString('id-ID')}</div>
                  <div className="product-meta">
                    {product.category} • Stock: {product.stock}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 20 }}>
              <button
                className="btn btn-primary"
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetchingNextPage}
              >
                {isFetchingNextPage
                  ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Loading more...</>
                  : hasNextPage
                  ? '📦 Load More Products'
                  : '✅ Semua produk sudah ditampilkan!'}
              </button>
            </div>
          </>
        )}
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><code>useInfiniteQuery</code> cocok untuk "Load More" dan infinite scroll</li>
          <li><code>getNextPageParam</code> return <code>undefined/null</code> → <code>hasNextPage</code> jadi false</li>
          <li>Data terakumulasi di <code>data.pages[]</code> — flatten pakai <code>flatMap</code></li>
          <li>Saat refetch, SEMUA pages di-refetch (bukan hanya page terakhir)</li>
          <li>Bisa juga pakai <code>getPreviousPageParam</code> untuk bi-directional scroll</li>
        </ul>
      </div>
    </div>
  );
}
