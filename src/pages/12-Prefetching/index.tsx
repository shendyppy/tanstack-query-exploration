import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPosts, getPostById } from "../../api/endpoints";
import { useState } from "react";
import CodeBlock from "../../components/CodeBlock";

export default function Prefetching() {
  const queryClient = useQueryClient();
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  const { data: posts } = useQuery({ queryKey: ["posts"], queryFn: getPosts });

  const { data: post, isPending: postLoading } = useQuery({
    queryKey: ["post-detail", selectedPostId],
    queryFn: () => getPostById(selectedPostId!),
    enabled: !!selectedPostId,
  });

  // Prefetch on hover
  const handlePrefetch = (postId: number) => {
    queryClient.prefetchQuery({
      queryKey: ["post-detail", postId],
      queryFn: () => getPostById(postId),
      staleTime: 10_000,
    });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 12 — Intermediate</div>
        <h1 className="page-title">Prefetching</h1>
        <p className="page-description">
          Prefetch data sebelum user membutuhkannya — misalnya saat hover link.
          Hasilnya? Navigasi yang terasa INSTANT! ⚡
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Cara Prefetch</h3>
        <ul>
          <li>
            <strong>prefetchQuery:</strong> Fetch dan simpan di cache tanpa
            hook. Cocok untuk event handlers (hover, focus)
          </li>
          <li>
            <strong>ensureQueryData:</strong> Sama seperti prefetch tapi return
            data — cocok kalau perlu data nya juga
          </li>
          <li>
            Prefetch mengikuti <code>staleTime</code> — tidak akan refetch jika
            data masih fresh
          </li>
          <li>
            Data yang di-prefetch langsung tersedia saat <code>useQuery</code>{" "}
            dipanggil
          </li>
        </ul>
      </div>

      <CodeBlock title="Prefetching.tsx">{`const queryClient = useQueryClient();

// Prefetch saat hover (di event handler)
const handleMouseEnter = (postId: number) => {
  queryClient.prefetchQuery({
    queryKey: ['post', postId],
    queryFn: () => getPostById(postId),
    staleTime: 10_000, // Tidak prefetch ulang dalam 10 detik
  });
};

// Saat user klik, data sudah ada di cache!
<div onMouseEnter={() => handleMouseEnter(post.id)}
     onClick={() => navigate(\`/posts/\${post.id}\`)}>
  {post.title}
</div>`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">
          Live Demo — Hover untuk Prefetch, Click untuk View
        </div>
        <p
          style={{
            fontSize: 13,
            color: "var(--text-secondary)",
            marginBottom: 16,
          }}
        >
          🖱️ Hover di post list — data akan di-prefetch. Click untuk melihat —
          data langsung muncul dari cache!
        </p>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">Posts (hover untuk prefetch)</div>
            <div className="item-list">
              {posts?.map((p) => (
                <div
                  key={p.id}
                  className="list-item"
                  style={{
                    cursor: "pointer",
                    borderColor:
                      selectedPostId === p.id
                        ? "var(--accent-primary)"
                        : undefined,
                  }}
                  onMouseEnter={() => handlePrefetch(p.id)}
                  onClick={() => setSelectedPostId(p.id)}
                >
                  <div className="list-item-content">
                    <div className="list-item-title">{p.title}</div>
                  </div>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {queryClient.getQueryData(["post-detail", p.id])
                      ? "✅ cached"
                      : "⏳ hover me"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {selectedPostId ? (
              postLoading ? (
                <div className="loading-overlay">
                  <span className="spinner" />
                </div>
              ) : post ? (
                <div className="card fade-in">
                  <div className="card-title">{post.title}</div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "var(--text-secondary)",
                      marginBottom: 8,
                    }}
                  >
                    {post.body}
                  </p>
                  <div className="list-item-meta">
                    by {post.author} • {post.createdAt} • ❤️ {post.likes}
                  </div>
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--success)",
                      marginTop: 12,
                    }}
                  >
                    ⚡ Muncul instant karena sudah di-prefetch saat hover!
                  </p>
                </div>
              ) : null
            ) : (
              <div className="loading-overlay" style={{ padding: 60 }}>
                🖱️ Hover & click post di sebelah kiri
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>
            <code>prefetchQuery</code> mengisi cache tanpa komponen — perfect
            untuk hover/focus
          </li>
          <li>
            Set <code>staleTime</code> di prefetch untuk menghindari prefetch
            berulang
          </li>
          <li>
            Data yang di-prefetch langsung tersedia untuk <code>useQuery</code>{" "}
            — zero loading time
          </li>
          <li>
            Bisa juga prefetch di route loader untuk server-side prefetching
          </li>
          <li>
            Pattern ini memberikan UX yang terasa sangat responsif dan cepat
          </li>
        </ul>
      </div>
    </div>
  );
}
