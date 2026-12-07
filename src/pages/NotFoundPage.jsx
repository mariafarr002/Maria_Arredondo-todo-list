
import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>

      <p>
        Sorry, the page you're looking for doesn't exist
        or may have been moved.
      </p>

      <p>Here are some helpful links to get you back on track:</p>

      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/todos">My Todos</Link>
          </li>
          <li>
            <Link to="/profile">My Profile</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default NotFoundPage
