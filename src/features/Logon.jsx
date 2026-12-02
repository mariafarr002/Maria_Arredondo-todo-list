import { useState } from "react"
import { useAuth } from '../contexts/AuthContext.jsx'

function Logon() {
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")
  const [isLoggingOn, setIsLoggingOn] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsLoggingOn(true)
    setAuthError("")

    try {
      const result = await login(email, password)
      if (!result.success) {
        setAuthError(result.error)
      }
    
      // const response = await fetch("/api/users/logon", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   credentials: "include",
      //   body: JSON.stringify({ email, password }),
      // })

      // const data = await response.json()

      // if (response.status === 200 && data.email && data.csrfToken) {
      //   onSetEmail(data.email)
      //   onSetToken(data.csrfToken)
      // } else {
      //   setAuthError(`Authentication failed: ${data?.message}`)
      // }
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
        <label htmlFor="email">email</label>
        <input
          id="email"
          // autoComplete="email"
          value={email}
          required
          onChange={(event) => setEmail(event.target.value)}
        ></input>

        <label htmlFor="password">password</label>
        <input
          id="password"
          value={password}
          type="password"
          required
          onChange={(event) => setPassword(event.target.value)}
        ></input>

        <button disabled={isLoggingOn}>
          {isLoggingOn ? "Logging in..." : "Log On"}
        </button>
      </form>
    </div>
  )
}

export default Logon
