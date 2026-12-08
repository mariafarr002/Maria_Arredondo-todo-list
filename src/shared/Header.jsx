import {useAuth} from '../contexts/AuthContext.jsx'
import Navigation from './Navigation.jsx'
import Logoff from '../features/Logoff.jsx'

function Header() {
  const { isAuthenticated, email } = useAuth()

  return (
    <header>
      <h1>My Daily Do's</h1>
      <Navigation />

            {isAuthenticated && (
        <div>
          <span>{email}</span>
          <Logoff />
        </div>
      )}
    </header>
  );
}

export default Header;