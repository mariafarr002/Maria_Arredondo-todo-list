import { useLocation, Link } from "react-router";

function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <section>
      <h2>404: Not Found</h2>
      <p>No route matches {pathname}</p>

      <nav> 
         <Link to="/about">Go back to About</Link>
         {"|"}
        <Link to="/todos">Go back to Todos</Link>
        {"|"}
         <Link to="/login">Go back to Login</Link>
        </nav>
     
    </section>
  );
}
export default NotFoundPage;