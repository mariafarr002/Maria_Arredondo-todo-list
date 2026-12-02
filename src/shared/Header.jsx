import {useAuth} from '../contexts/AuthContext.jsx'

function Header() {
  const isAuthenticated = useAuth()

  return (
    <header>
      <h1>My Daily Do's</h1>
    </header>
  );
}

export default Header;