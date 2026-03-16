import { useQuery, useQueries } from '@tanstack/react-query';
import { getUsers, getProjects, getTodos } from '../../api/endpoints';
import CodeBlock from '../../components/CodeBlock';
import { useState } from 'react';

export default function ParallelQueries() {
  const [userIds] = useState([1, 2, 3, 4]);

  // Manual parallel queries — saat jumlah query fixed
  const { data: users, isPending: usersLoading } = useQuery({ queryKey: ['users'], queryFn: getUsers });
  const { data: projects, isPending: projectsLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects });
  const { data: todos, isPending: todosLoading } = useQuery({ queryKey: ['todos'], queryFn: getTodos });

  // Dynamic parallel queries — saat jumlah query bervariasi
  const userQueries = useQueries({
    queries: userIds.map((id) => ({
      queryKey: ['user', id],
      queryFn: async () => {
        const res = await fetch(`http://localhost:3001/users/${id}`);
        return res.json();
      },
    })),
  });

  const allUsersLoaded = userQueries.every((q) => q.isSuccess);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 07 — Intermediate</div>
        <h1 className="page-title">Parallel Queries</h1>
        <p className="page-description">
          Parallel queries dijalankan bersamaan untuk memaksimalkan kecepatan fetching.
          Ada dua cara: manual (multiple useQuery) dan dynamic (useQueries).
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Kapan Pakai Apa?</h3>
        <ul>
          <li><strong>Manual Parallel:</strong> Gunakan multiple <code>useQuery</code> saat jumlah query tetap/fixed</li>
          <li><strong>useQueries:</strong> Gunakan saat jumlah query bervariasi/dynamic (dari array)</li>
          <li>Semua query dijalankan bersamaan — React tidak menunggu satu selesai untuk mulai yang lain</li>
          <li><code>useQueries</code> return array of query results</li>
        </ul>
      </div>

      <CodeBlock title="ParallelQueries.tsx">{`// 1. Manual Parallel — jumlah query fixed
const { data: users } = useQuery({ queryKey: ['users'], queryFn: getUsers });
const { data: projects } = useQuery({ queryKey: ['projects'], queryFn: getProjects });
const { data: todos } = useQuery({ queryKey: ['todos'], queryFn: getTodos });
// ↑ Semua fetch berjalan bersamaan!

// 2. Dynamic Parallel — jumlah query bervariasi
const userQueries = useQueries({
  queries: userIds.map((id) => ({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  })),
});
// userQueries = [{ data, isPending, error }, { ... }, ...]`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Manual Parallel Queries</div>

        <div className="grid-3">
          <div className="card">
            <div className="card-subtitle">Users</div>
            {usersLoading ? (
              <span className="spinner" />
            ) : (
              <div style={{ fontSize: 24, fontWeight: 800 }}>{users?.length}</div>
            )}
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>total users</div>
          </div>
          <div className="card">
            <div className="card-subtitle">Projects</div>
            {projectsLoading ? (
              <span className="spinner" />
            ) : (
              <div style={{ fontSize: 24, fontWeight: 800 }}>{projects?.length}</div>
            )}
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>total projects</div>
          </div>
          <div className="card">
            <div className="card-subtitle">Todos</div>
            {todosLoading ? (
              <span className="spinner" />
            ) : (
              <div style={{ fontSize: 24, fontWeight: 800 }}>{todos?.length}</div>
            )}
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>total todos</div>
          </div>
        </div>
      </div>

      <div className="demo-area">
        <div className="demo-title">Live Demo — Dynamic Parallel (useQueries)</div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
          Fetching {userIds.length} users secara parallel dengan <code>useQueries</code>:
        </p>

        {allUsersLoaded ? (
          <div className="grid-2">
            {userQueries.map((query, i) => (
              <div key={userIds[i]} className="user-card">
                <span className="user-avatar">{query.data?.avatar}</span>
                <div className="user-info">
                  <h4>{query.data?.name}</h4>
                  <p>{query.data?.role}</p>
                  <p>{query.data?.email}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="loading-overlay"><span className="spinner" /> Loading users in parallel...</div>
        )}
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>Multiple <code>useQuery</code> = otomatis parallel (React tidak menunggu satu selesai)</li>
          <li><code>useQueries</code> untuk dynamic queries — accepts array of query configs</li>
          <li><code>useQueries</code> returns array of query results — bisa check individual status</li>
          <li>Semua parallel query di-cache terpisah berdasarkan key masing-masing</li>
        </ul>
      </div>
    </div>
  );
}
