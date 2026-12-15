import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import styles from "./Navigation.module.css";

function Navigation() {
  const { isAuthenticated } = useAuth();

  const linkClassName = ({ isActive }) =>
    `${styles.navItem} ${isActive ? styles.active : ""}`;

  return (
    <nav className={styles.nav}>
      <p className={styles.navTitle}>MENU</p>

      <ul className={styles.navList}
       style={{
          listStyle: "none",
          display: "flex",
          gap: "1rem",
          padding: 0,
        }}>
        <li>
          <NavLink to="/about" className={linkClassName}>
            About
          </NavLink>
        </li>

        {isAuthenticated && (
          <>
            <li>
              <NavLink to="/todos" className={linkClassName}>
                ✿ &nbsp; My Todos
              </NavLink>
            </li>

            <li>
              <NavLink to="/profile" className={linkClassName}>
                Profile
              </NavLink>
            </li>
          </>
        )}

        {!isAuthenticated && (
          <li>
            <NavLink to="/login" className={linkClassName}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;