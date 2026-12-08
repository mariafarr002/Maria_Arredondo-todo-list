import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext.jsx"

function ProfilePage() {
  const { user, token, isAuthenticated } = useAuth()

  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    percentage: 0,
  })

  const [isloading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchTodoStats() {
      setIsLoading(true)
      setError("")

      try {
        const response = await fetch("/api/tasks", {
          method: "GET",
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        })

        if (!response.ok) {
          throw new Error("Failed to fetch todos")
        }

        const data = await response.json()

        const total = data.tasks.length
        const completed = data.tasks.filter((todo) => todo.isCompleted).length
        const active = total - completed
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

        setTodoStats({
          total,
          completed,
          active,
          percentage,
        })
      } catch (error) {
        setError(`Error loading statistics: ${error.message}`)
      } finally {
        setIsLoading(false)
      }
    }

    if (token) {
      fetchTodoStats()
    }

  }, [token])


  return (
    <div>
      <h1>Profile</h1>

      <section>
        <h2>User Information</h2>

        <p>
          <strong>Name:</strong> {user?.name || "User"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {isAuthenticated ? "Logged In" : "Logged Out"}
        </p>
      </section>

      <section>
        <h2>Todo Statistics</h2>

        {isloading && <p>Loading statistics...</p>}

        {error && <p>{error}</p>}

        {!isloading && !error && (
          <>
            <p>Total Todos: {todoStats.total}</p>
            <p>Completed Todos: {todoStats.completed}</p>
            <p>Active Todos: {todoStats.active}</p>
            <p>Completion Rate: {todoStats.percentage}%</p>
          </>
        )}
      </section>
    </div>
  )
}

export default ProfilePage
