import { useQuery } from "@tanstack/react-query";
import apiClient from "../../api/client";
import { type Post } from "../../api/endpoints";
import CodeBlock from "../../components/CodeBlock";

export default function QueryFunctions() {
  // Using QueryFunctionContext
  const {
    data: posts,
    isPending,
    error,
  } = useQuery<Post[]>({
    queryKey: ["posts-with-context"],
    queryFn: async ({ queryKey, signal }) => {
      // queryKey tersedia di dalam queryFn via context
      console.log("Query Key:", queryKey);
      const { data } = await apiClient.get("/posts", { signal });
      return data;
    },
  });

  // Demo: fetch with error handling for non-throwing clients like fetch
  const { data: repoData } = useQuery({
    queryKey: ["github-repo"],
    queryFn: async () => {
      const res = await fetch("https://api.github.com/repos/TanStack/query");
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    staleTime: 60_000,
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 03 — Core</div>
        <h1 className="page-title">Query Functions</h1>
        <p className="page-description">
          Query function bisa berupa function apapun yang mereturn Promise. Yang
          penting: resolve data atau throw error. TanStack Query juga pass
          context ke query function.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 QueryFunctionContext</h3>
        <p>Setiap query function menerima object context yang berisi:</p>
        <ul>
          <li>
            <strong>queryKey:</strong> Key lengkap dari query (berguna untuk
            dynamic endpoints)
          </li>
          <li>
            <strong>signal:</strong> AbortSignal untuk cancel request saat query
            di-unmount/invalidate
          </li>
          <li>
            <strong>meta:</strong> Optional metadata yang bisa ditambahkan ke
            query config
          </li>
        </ul>
      </div>

      <CodeBlock title="QueryFunctions.tsx">{`// ✅ Menggunakan QueryFunctionContext
useQuery({
  queryKey: ['posts'],
  queryFn: async ({ queryKey, signal }) => {
    console.log('Key:', queryKey); // ['posts']
    const { data } = await axios.get('/posts', { signal });
    return data;
  },
});

// ⚠️ fetch() TIDAK throw error pada HTTP errors!
useQuery({
  queryKey: ['github-repo'],
  queryFn: async () => {
    const res = await fetch('https://api.github.com/repos/TanStack/query');
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  },
});

// ✅ axios auto-throw pada non-2xx status — langsung aman`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">
          Live Demo — Posts dari JSON Server & GitHub API
        </div>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">Posts (Axios + Context)</div>
            {isPending ? (
              <div className="loading-overlay">
                <span className="spinner" /> Loading...
              </div>
            ) : error ? (
              <div className="error-message">{error.message}</div>
            ) : (
              <div className="item-list">
                {posts?.map((p) => (
                  <div key={p.id} className="list-item">
                    <div className="list-item-title">{p.title}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="card-subtitle">
              GitHub Repo (fetch + manual error throw)
            </div>
            {repoData ? (
              <div className="card">
                <div className="card-title">{repoData.full_name}</div>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text-secondary)",
                    marginBottom: 8,
                  }}
                >
                  {repoData.description}
                </p>
                <div style={{ display: "flex", gap: 16, fontSize: 13 }}>
                  <span>⭐ {repoData.stargazers_count?.toLocaleString()}</span>
                  <span>🍴 {repoData.forks_count?.toLocaleString()}</span>
                  <span>👀 {repoData.subscribers_count?.toLocaleString()}</span>
                </div>
              </div>
            ) : (
              <div className="loading-overlay">
                <span className="spinner" /> Loading GitHub data...
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>
            Query function HARUS return Promise — resolve data atau throw error
          </li>
          <li>
            <code>fetch()</code> TIDAK throw pada HTTP errors — harus manual
            check <code>res.ok</code>
          </li>
          <li>
            Axios/ky auto-throw pada non-2xx — lebih aman untuk TanStack Query
          </li>
          <li>
            Gunakan <code>signal</code> dari context untuk support request
            cancellation
          </li>
          <li>
            Query key tersedia di <code>queryFn</code> via context — berguna
            untuk dynamic endpoints
          </li>
        </ul>
      </div>
    </div>
  );
}
