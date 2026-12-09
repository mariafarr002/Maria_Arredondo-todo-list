import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router"
import { useAuth } from "../contexts/AuthContext.jsx"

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
      setAuthError(`Error: ${error.name} | ${error.message}`)
    } finally {
      setIsLoggingOn(false)
    }
  }

  return (
    <div>
      <h1>Login</h1>

      {authError && <p className="error-alert">{authError}</p>}

      <form onSubmit={handleSubmit} className="login-form">
        <label htmlFor="email">email
        <input
          id="email"
          value={email}
          required
          onChange={(event) => setEmail(event.target.value)}
        />
</label>
        <label htmlFor="password">password
        <input
          id="password"
          value={password}
          type="password"
          required
          onChange={(event) => setPassword(event.target.value)}
        />
</label>
        <button disabled={isLoggingOn}>
          {isLoggingOn ? "Logging in..." : "Log On"}
        </button>
      </form>
    </div>
  )
}

export default LoginPage
