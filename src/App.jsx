
import styles from "./App.module.css"
import { Routes, Route } from "react-router"
import TodosPage from "./pages/TodosPage.jsx"
import Header from "./shared/Header.jsx"
import Logoff from "./features/Logoff.jsx"

import HomePage from "./pages/HomePage.jsx"
import AboutPage from "./pages/AboutPage.jsx"
import LoginPage from "./pages/LoginPage.jsx"
import ProfilePage from "./pages/ProfilePage.jsx"
import RequireAuth from "./components/RequireAuth.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"

function App() {
  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.content}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/todos"
            element={
              <RequireAuth>
                <TodosPage />
              </RequireAuth>
            }
          />

          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />

          <Route path="/logoff" element={<Logoff />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
