import { useLocation, useNavigate } from "react-router"
import { useEffect } from "react"
import { useAuth } from "../contexts/AuthContext.jsx"

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true, state: { from: location } })
    }
  }, [isAuthenticated, location, navigate])

  if (!isAuthenticated) {
    return <p>Redirecting to login page...</p>
  }

  return children
}

export default RequireAuth
