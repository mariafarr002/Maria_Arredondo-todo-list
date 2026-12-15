import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router"
import { useAuth } from "../contexts/AuthContext.jsx"
import styles from "./LoginPage.module.css"

function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || "/todos"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")
  const [isLoggingOn, setIsLoggingOn] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  async function handleSubmit(event) {
    event.preventDefault()
    setIsLoggingOn(true)
    setAuthError("")

    try {
      const result = await login(email, password)
      if (!result.success) {
              setAuthError(result.error || "Login failed. Please try again.")
    }
  } catch (error) {
    console.error("Login error:", error)
 
    setAuthError(
      "Something went wrong while logging in. Please try again."
    )
  } finally {
    setIsLoggingOn(false)
  }
}

return (
  <div className={styles.page}>
    <div className={styles.card}>
      <h1 className={styles.title}>Welcome Back ♡</h1>

      <p className={styles.subtitle}>
        Log in to keep planning your day.
      </p>

      {authError && (
        <p className={`error-alert ${styles.error}`}>
          {authError}
        </p>
      )}

      <form onSubmit={handleSubmit}  className={`login-form ${styles.form}`}>
        <label htmlFor="email">
          Email
          <input
            id="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label htmlFor="password">
          Password
          <input
            id="password"
            value={password}
            type="password"
            required
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        <button disabled={isLoggingOn}>
          {isLoggingOn ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  </div>
)
}

export default LoginPage
