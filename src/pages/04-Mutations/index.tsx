import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  type Todo,
} from "../../api/endpoints";
import { useState } from "react";
import CodeBlock from "../../components/CodeBlock";

export default function Mutations() {
  const queryClient = useQueryClient();
  const [newTitle, setNewTitle] = useState("");

  const { data: todos, isPending } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  // CREATE mutation
  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setNewTitle("");
    },
    onError: (error) => {
      console.error("Create failed:", error);
    },
  });

  // UPDATE mutation (toggle completed)
  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // DELETE mutation
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    createMutation.mutate({
      title: newTitle.trim(),
      completed: false,
      priority: "medium",
    });
  };

  const handleToggle = (todo: Todo) => {
    updateMutation.mutate({ id: todo.id, completed: !todo.completed });
  };

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 04 — Core</div>
        <h1 className="page-title">Mutations (useMutation)</h1>
        <p className="page-description">
          Mutations digunakan untuk create, update, atau delete data. Berbeda
          dari query, mutation di-trigger secara manual via{" "}
          <code>mutate()</code>.
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Mutation Callbacks</h3>
        <ul>
          <li>
            <strong>onMutate:</strong> Dipanggil sebelum mutation fire (berguna
            untuk optimistic updates)
          </li>
          <li>
            <strong>onSuccess:</strong> Dipanggil saat mutation berhasil —
            biasanya invalidate queries di sini
          </li>
          <li>
            <strong>onError:</strong> Dipanggil saat mutation gagal — handle
            error / rollback
          </li>
          <li>
            <strong>onSettled:</strong> Dipanggil setelah mutation selesai
            (success atau error)
          </li>
        </ul>
      </div>

      <CodeBlock title="Mutations.tsx">{`const queryClient = useQueryClient();

const createMutation = useMutation({
  mutationFn: createTodo,        // Function yang melakukan API call
  onSuccess: () => {
    // Invalidate & refetch todos setelah create berhasil
    queryClient.invalidateQueries({ queryKey: ['todos'] });
  },
  onError: (error) => {
    console.error('Failed:', error);
  },
});

// Trigger mutation
createMutation.mutate({ title: 'New Todo', completed: false });

// Mutation states
createMutation.isPending  // Sedang proses?
createMutation.isError    // Gagal?
createMutation.isSuccess  // Berhasil?`}</CodeBlock>

      <div className="demo-area">
        <div className="demo-title">Live Demo — CRUD Todos</div>

        {/* Create Form */}
        <div className="form-row" style={{ marginBottom: 20 }}>
          <input
            className="input"
            placeholder="Tambah todo baru..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          />
          <button
            className="btn btn-primary"
            onClick={handleCreate}
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? (
              <>
                <span className="spinner" style={{ width: 14, height: 14 }} />{" "}
                Adding...
              </>
            ) : (
              "+ Add"
            )}
          </button>
        </div>

        {/* Mutation Status */}
        {createMutation.isSuccess && (
          <div
            style={{ fontSize: 12, color: "var(--success)", marginBottom: 12 }}
          >
            ✅ Todo berhasil ditambahkan!
          </div>
        )}

        {/* Todo List */}
        {isPending ? (
          <div className="loading-overlay">
            <span className="spinner" /> Loading...
          </div>
        ) : (
          <div className="item-list">
            {todos?.map((todo) => (
              <div key={todo.id} className="list-item">
                <div className="list-item-content">
                  <div
                    className={`checkbox ${todo.completed ? "checked" : ""}`}
                    onClick={() => handleToggle(todo)}
                  />
                  <div>
                    <div
                      className="list-item-title"
                      style={{
                        textDecoration: todo.completed
                          ? "line-through"
                          : "none",
                        opacity: todo.completed ? 0.5 : 1,
                      }}
                    >
                      {todo.title}
                    </div>
                    <div className={`list-item-meta priority-${todo.priority}`}>
                      {todo.priority} priority
                    </div>
                  </div>
                </div>
                <div className="list-item-actions">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteMutation.mutate(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li>
            <code>useMutation</code> butuh <code>mutationFn</code> — function
            yang return Promise
          </li>
          <li>
            Mutation harus di-trigger manual via <code>mutate()</code> atau{" "}
            <code>mutateAsync()</code>
          </li>
          <li>
            Gunakan <code>onSuccess</code> callback untuk invalidate related
            queries
          </li>
          <li>
            Mutation punya state sendiri: <code>isPending</code>,{" "}
            <code>isError</code>, <code>isSuccess</code>
          </li>
          <li>
            <code>mutateAsync()</code> return Promise — berguna kalau perlu
            await hasilnya
          </li>
        </ul>
      </div>
    </div>
  );
}
