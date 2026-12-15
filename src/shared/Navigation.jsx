import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import styles from "./Navigation.module.css";

function Navigation() {
  const { isAuthenticated } = useAuth();

  const linkClass = ({ isActive }) =>
    `${styles.navItem} ${isActive ? styles.active : ""}`;

  return (
    <nav className={styles.nav}>
      <p className={styles.navTitle}>MENU</p>

      <ul className={styles.navList}>
        <li>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </li>

        {isAuthenticated && (
          <>
            <li>
              <NavLink to="/todos" className={linkClass}>
                ✿ My Tasks
              </NavLink>
            </li>

            <li>
              <NavLink to="/profile" className={linkClass}>
                Profile
              </NavLink>
            </li>
          </>
        )}

        {!isAuthenticated && (
          <li>
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;