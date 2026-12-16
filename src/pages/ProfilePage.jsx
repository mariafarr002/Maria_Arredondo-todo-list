import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext.jsx"
import styles from "./AboutProfilePage.module.css"

function ProfilePage() {
  const { email, name, token, isAuthenticated } = useAuth()

  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    percentage: 0,
  })

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return

      try {
        setIsLoading(true)
        setError("")

        const response = await fetch("/api/tasks?limit=100", {
          method: "GET",
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        })

        if (response.status === 401) {
          throw new Error("Unauthorized")
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch todos: ${response.status}`)
        }

        const todos = await response.json()

        const total = todos.tasks.length
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length
        const active = total - completed
        const percentage =
          total === 0 ? 0 : Math.round((completed / total) * 100)

        setTodoStats({ total, completed, active, percentage })
      } catch (error) {
        console.error("Failed to load todo statistics:", error)
        setError("Unable to load your todo statistics. Please try again later.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchTodoStats()
  }, [token])

  return (
  <div className={styles.page}>
    <section className={styles.section}>
      <h1 className={styles.title}>Profile</h1>

      <p className={styles.intro}>
        View your account information and track your progress.
      </p>

      <h2>User Information</h2>

      <p>
        <strong>Name:</strong> {name}
      </p>

      <p>
        <strong>Email:</strong> {email}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {isAuthenticated ? "Logged In" : "Logged Out"}
      </p>

      <h2>Todo Statistics</h2>

      {isLoading ? (
        <p>Loading statistics...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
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
