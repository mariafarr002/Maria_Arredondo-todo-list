import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

function ProfilePage() {
  const { user, token, isAuthenticated } = useAuth();

  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError('');

        const response = await fetch('/api/tasks', {
          method: 'GET',
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch todos');
        }

        const data = await response.json();

        const total = data.tasks.length;
        const completed = data.tasks.filter(
          (todo) => todo.isCompleted
        ).length;
        const active = total - completed;

        setTodoStats({
          total,
          completed,
          active,
        });
      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionRate =
    todoStats.total > 0
      ? Math.round(
          (todoStats.completed / todoStats.total) * 100
        )
      : 0;

  return (
    <div>
      <h1>Profile</h1>

      <section>
        <h2>User Information</h2>

        <p>
          <strong>Name:</strong>{' '}
          {user?.name || 'Unknown User'}
        </p>

        <p>
          <strong>Status:</strong>{' '}
          {isAuthenticated ? 'Logged In' : 'Logged Out'}
        </p>
      </section>

      <section>
        <h2>Todo Statistics</h2>

        {loading && <p>Loading statistics...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>
            <p>Total Todos: {todoStats.total}</p>
            <p>Completed Todos: {todoStats.completed}</p>
            <p>Active Todos: {todoStats.active}</p>
            <p>Completion Rate: {completionRate}%</p>
          </>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;