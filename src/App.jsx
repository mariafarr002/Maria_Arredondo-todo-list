import "./App.css"
import { Routes, Route } from "react-router"
import TodosPage from "./features/Todos/TodosPage.jsx"
import Header from "./shared/Header.jsx"
import Logon from "./features/Logon.jsx"
import Logoff from "./features/Logoff.jsx"

function App() {

  return (
    <div>
    

    
        <>
          <Header />
          <Routes>
            
          </Routes>
          <TodosPage />
          <Logoff />
        </>
     
        <Logon />
     
    </div>
  )
}

export default App
