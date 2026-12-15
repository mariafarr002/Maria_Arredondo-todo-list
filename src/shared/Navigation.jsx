import { NavLink } from "react-router"
import { useAuth } from "../contexts/AuthContext.jsx"

const navLinkStyle = ({ isActive }) => {
  return isActive
    ? {
        fontWeight: "bold",
        textDecoration: "underline",
      }
    : undefined
}

function Navigation() {
  const { isAuthenticated } = useAuth()

  return (
    <nav>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "1rem",
          padding: 0,
        }}
      >
        <li>
          <NavLink to="/about" style={navLinkStyle}>
            About
          </NavLink>
        </li>

        {isAuthenticated && (
          <>
            <li>
              <NavLink to="/todos" style={navLinkStyle}>
                Todos
              </NavLink>
            </li>

            <li>
              <NavLink to="/profile" style={navLinkStyle}>
                Profile
              </NavLink>
            </li>
          </>
        )}

        {!isAuthenticated && (
          <li>
            <NavLink to="/login" style={navLinkStyle}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navigation
