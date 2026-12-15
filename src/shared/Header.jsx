import { useAuth } from "../contexts/AuthContext.jsx"
import Navigation from "./Navigation.jsx"
import Logoff from "../features/Logoff.jsx"
import styles from "./Header.module.css"

function Header() {
  const { isAuthenticated, email } = useAuth()

  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>
        My Daily Do's<span>♡</span>
      </h1>
      <Navigation />

      {isAuthenticated && (
        <div className={styles.userSection}>
          <div className={styles.email}>{email}</div>
          <Logoff />
        </div>
      )}
    </header>
  )
}

export default Header
