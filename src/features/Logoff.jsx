import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import styles from "./Logoff.module.css";

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    setError("");

    try {
      const result = await logout();

      if (result.success) {
        navigate("/login", { replace: true });
      } else {
        setError(result.error);
      }
    } finally {
      setIsLoggingOut(false);
    } 
  }

  return (
    <div>
      <button className={styles.logoutButton}
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? "Logging out..." : "Log Off"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default Logoff;