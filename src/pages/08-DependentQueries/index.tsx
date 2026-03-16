import { useQuery } from "@tanstack/react-query";
import { getUsers, getProjectsByUserId, type User } from "../../api/endpoints";
import { useState } from "react";
import CodeBlock from "../../components/CodeBlock";

export default function DependentQueries() {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  // First query — get users
  const { data: users, isPending: usersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  // Second query — depends on selectedUserId
  const { data: selectedUser, isPending: userLoading } = useQuery<User>({
    queryKey: ["user", selectedUserId],
    queryFn: async () => {
      const res = await fetch(`http://localhost:3001/users/${selectedUserId}`);
      return res.json();
    },
    enabled: !!selectedUserId, // Only fetch when user is selected
  });

  // Third query — depends on selectedUser
  const {
    data: projects,
    isPending: projectsLoading,
    fetchStatus,
  } = useQuery({
    queryKey: ["projects", { userId: selectedUserId }],
    queryFn: () => getProjectsByUserId(selectedUserId!),
    enabled: !!selectedUserId, // Only fetch when user is selected
  });

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 08 — Intermediate</div>
        <h1 className="page-title">Dependent (Serial) Queries</h1>
        <p className="page-description">
          Dependent queries menunggu query sebelumnya selesai baru mulai fetch.
          Gunakan option <code>enabled</code> untuk mengontrol kapan query
          dijalankan.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Konsep</h3>
        <ul>
          <li>
            <strong>enabled: false</strong> — Query TIDAK akan otomatis fetch
          </li>
          <li>
            Sangat berguna untuk waterfall/serial queries di mana query B butuh
            data dari query A
          </li>
          <li>
            Saat <code>enabled</code> berubah dari false ke true, query akan
            fetch
          </li>
          <li>
            Bisa juga pakai expression: <code>enabled: !!userId</code>
          </li>
        </ul>
      </div>

      <CodeBlock title="DependentQueries.tsx">{`// Step 1: Fetch user
const { data: user } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => getUserById(userId),
});

// Step 2: Fetch projects — HANYA jika user sudah ada
const { data: projects } = useQuery({
  queryKey: ['projects', { userId: user?.id }],
  queryFn: () => getProjectsByUserId(user!.id),
  enabled: !!user?.id, // 👈 Query baru jalan kalau user.id ada
});`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">
          Live Demo — Select User → Load Projects
        </div>

        <div className="grid-2">
          <div>
            <div className="card-subtitle">Step 1: Pilih User</div>
            {usersLoading ? (
              <div className="loading-overlay">
                <span className="spinner" />
              </div>
            ) : (
              <div className="item-list">
                {users?.map((u) => (
                  <div
                    key={u.id}
                    className="list-item"
                    style={{
                      cursor: "pointer",
                      borderColor:
                        selectedUserId === u.id
                          ? "var(--accent-primary)"
                          : undefined,
                    }}
                    onClick={() => setSelectedUserId(u.id)}
                  >
                    <div className="list-item-content">
                      <span className="user-avatar" style={{ fontSize: 20 }}>
                        {u.avatar}
                      </span>
                      <div>
                        <div className="list-item-title">{u.name}</div>
                        <div className="list-item-meta">{u.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {!selectedUserId ? (
              <div className="loading-overlay" style={{ padding: 60 }}>
                👈 Pilih user dulu untuk melihat projects
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    marginTop: 8,
                  }}
                >
                  (Query "projects" punya <code>enabled: false</code> sampai
                  user dipilih)
                </div>
              </div>
            ) : (
              <>
                <div className="card-subtitle">
                  Step 2: Projects milik {selectedUser?.name || "..."}
                  {projectsLoading && fetchStatus === "fetching" && (
                    <span
                      className="spinner"
                      style={{ width: 12, height: 12, marginLeft: 8 }}
                    />
                  )}
                </div>

                {userLoading ? (
                  <div className="loading-overlay">
                    <span className="spinner" /> Loading user...
                  </div>
                ) : selectedUser ? (
                  <div className="user-card" style={{ marginBottom: 12 }}>
                    <span className="user-avatar">{selectedUser.avatar}</span>
                    <div className="user-info">
                      <h4>{selectedUser.name}</h4>
                      <p>{selectedUser.email}</p>
                    </div>
                  </div>
                ) : null}

                {projectsLoading ? (
                  <div className="loading-overlay">
                    <span className="spinner" /> Loading projects...
                  </div>
                ) : projects?.length ? (
                  <div className="item-list">
                    {projects.map((p) => (
                      <div key={p.id} className="list-item">
                        <div className="list-item-content">
                          <div>
                            <div className="list-item-title">{p.name}</div>
                            <div className="list-item-meta">
                              {p.status} • {p.progress}% complete
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background: `conic-gradient(var(--accent-primary) ${p.progress}%, var(--bg-glass) 0)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 10,
                            fontWeight: 700,
                          }}
                        >
                          {p.progress}%
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                    Tidak ada projects
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>
            <code>enabled: false</code> mencegah query dari auto-fetching
          </li>
          <li>
            Pakai boolean expression: <code>enabled: !!userId</code> untuk
            conditional fetching
          </li>
          <li>
            Saat <code>enabled</code> berubah ke true, komponen re-render dan
            query mulai fetch
          </li>
          <li>
            Dependent queries membentuk "waterfall" — sequential, bukan parallel
          </li>
          <li>
            Minimize dependent queries jika perlu performance — gun bakun
            parallel jika bisa
          </li>
        </ul>
      </div>
    </div>
  );
}
