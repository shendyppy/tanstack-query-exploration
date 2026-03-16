import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTodos, updateTodo, createTodo, type Todo } from '../../api/endpoints';
import { useState } from 'react';
import CodeBlock from '../../components/CodeBlock';

export default function OptimisticUpdates() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<'ui' | 'cache'>('ui');
  const [newTodo, setNewTodo] = useState('');

  const { data: todos } = useQuery({ queryKey: ['todos-optimistic'], queryFn: getTodos });

  // Method 1: Optimistic Update via UI (using variables)
  const toggleMutationUI = useMutation({
    mutationFn: updateTodo,
  });

  // Method 2: Optimistic Update via Cache (using onMutate)
  const toggleMutationCache = useMutation({
    mutationFn: updateTodo,
    onMutate: async (newTodo) => {
      // Cancel ongoing fetches
      await queryClient.cancelQueries({ queryKey: ['todos-optimistic'] });
      // Snapshot previous value
      const previousTodos = queryClient.getQueryData<Todo[]>(['todos-optimistic']);
      // Optimistically update the cache
      queryClient.setQueryData<Todo[]>(['todos-optimistic'], (old) =>
        old?.map((todo) =>
          todo.id === newTodo.id ? { ...todo, ...newTodo } : todo
        )
      );
      return { previousTodos };
    },
    onError: (_err, _newTodo, context) => {
      // Rollback on error
      queryClient.setQueryData(['todos-optimistic'], context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos-optimistic'] });
    },
  });

  const addTodoOptimistic = useMutation({
    mutationFn: createTodo,
    onMutate: async (newTodoData) => {
      await queryClient.cancelQueries({ queryKey: ['todos-optimistic'] });
      const previousTodos = queryClient.getQueryData<Todo[]>(['todos-optimistic']);
      queryClient.setQueryData<Todo[]>(['todos-optimistic'], (old) => [
        ...(old ?? []),
        { id: Date.now(), ...newTodoData } as Todo,
      ]);
      return { previousTodos };
    },
    onError: (_err, _newTodo, context) => {
      queryClient.setQueryData(['todos-optimistic'], context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos-optimistic'] });
    },
  });

  const handleToggle = (todo: Todo) => {
    if (tab === 'ui') {
      toggleMutationUI.mutate({ id: todo.id, completed: !todo.completed });
    } else {
      toggleMutationCache.mutate({ id: todo.id, completed: !todo.completed });
    }
  };

  // For UI method, compute optimistic state
  const displayTodos = tab === 'ui'
    ? todos?.map((todo) => {
        if (toggleMutationUI.isPending && (toggleMutationUI.variables as any)?.id === todo.id) {
          return { ...todo, completed: !(toggleMutationUI.variables as any)?.completed === false };
        }
        return todo;
      })
    : todos;

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-badge">Module 11 — Intermediate</div>
        <h1 className="page-title">Optimistic Updates</h1>
        <p className="page-description">
          Update UI langsung sebelum server merespons — memberikan pengalaman "instant" untuk user.
          Ada 2 cara: via UI (variables) dan via Cache (onMutate).
        </p>
      </div>

      <div className="explanation">
        <h3>📖 Dua Pendekatan</h3>
        <ul>
          <li><strong>Via UI:</strong> Pakai <code>mutation.variables</code> + <code>isPending</code> untuk render optimistic state. Lebih simple, cocok saat mutation & query di komponen yang sama</li>
          <li><strong>Via Cache:</strong> Update cache langsung di <code>onMutate</code>, rollback di <code>onError</code>. Lebih powerful, works across components</li>
        </ul>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'ui' ? 'active' : ''}`} onClick={() => setTab('ui')}>
          Via UI (variables)
        </button>
        <button className={`tab ${tab === 'cache' ? 'active' : ''}`} onClick={() => setTab('cache')}>
          Via Cache (onMutate)
        </button>
      </div>

      {tab === 'ui' ? (
        <CodeBlock title="OptimisticViaUI.tsx">{`const mutation = useMutation({ mutationFn: updateTodo });

// Di render, cek apakah item ini sedang di-mutate
{todos.map(todo => {
  const isOptimistic = mutation.isPending && mutation.variables?.id === todo.id;
  const displayCompleted = isOptimistic 
    ? mutation.variables.completed 
    : todo.completed;

  return <TodoItem completed={displayCompleted} />
})}`}</CodeBlock>
      ) : (
        <CodeBlock title="OptimisticViaCache.tsx">{`const mutation = useMutation({
  mutationFn: updateTodo,
  onMutate: async (newData) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] });
    const previous = queryClient.getQueryData(['todos']);
    
    // Update cache langsung!
    queryClient.setQueryData(['todos'], (old) =>
      old.map(t => t.id === newData.id ? { ...t, ...newData } : t)
    );
    
    return { previous }; // Untuk rollback
  },
  onError: (err, newData, context) => {
    queryClient.setQueryData(['todos'], context.previous); // Rollback!
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] }); // Sync
  },
})`}</CodeBlock>
      )}

      <div className="demo-area">
        <div className="demo-title">Live Demo — Optimistic Todo ({tab === 'ui' ? 'Via UI' : 'Via Cache'})</div>

        <div className="form-row" style={{ marginBottom: 16 }}>
          <input
            className="input"
            placeholder="Add todo (optimistic)..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && newTodo.trim()) {
                addTodoOptimistic.mutate({ title: newTodo.trim(), completed: false, priority: 'medium' });
                setNewTodo('');
              }
            }}
          />
          <button className="btn btn-primary" onClick={() => {
            if (newTodo.trim()) {
              addTodoOptimistic.mutate({ title: newTodo.trim(), completed: false, priority: 'medium' });
              setNewTodo('');
            }
          }}>
            + Add
          </button>
        </div>

        <div className="item-list">
          {(displayTodos ?? todos)?.map((todo) => (
            <div key={todo.id} className="list-item" style={{ cursor: 'pointer' }} onClick={() => handleToggle(todo)}>
              <div className="list-item-content">
                <div className={`checkbox ${todo.completed ? 'checked' : ''}`} />
                <div className="list-item-title" style={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  opacity: todo.completed ? 0.5 : 1,
                }}>
                  {todo.title}
                </div>
              </div>
              <span className={`list-item-meta priority-${todo.priority}`}>{todo.priority}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12 }}>
          Click item untuk toggle. Perhatikan — UI langsung berubah tanpa menunggu server! ⚡
        </p>
      </div>

      <div className="key-takeaways">
        <h3>💡 Key Takeaways</h3>
        <ul>
          <li><strong>Via UI</strong> lebih simple — pakai <code>variables</code> + <code>isPending</code> dari mutation</li>
          <li><strong>Via Cache</strong> lebih powerful — works even when mutation & query di komponen berbeda</li>
          <li>Selalu sediakan rollback di <code>onError</code> saat pakai via cache</li>
          <li><code>onSettled</code> = invalidate queries untuk sync dengan server (apapun hasilnya)</li>
          <li>Cancel ongoing queries di <code>onMutate</code> agar tidak overwrite optimistic data</li>
        </ul>
      </div>
    </div>
  );
}
