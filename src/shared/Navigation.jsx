
import { NavLink } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';

const navLinkStyle = ({ isActive }) => {
  return isActive
    ? {
    fontWeight: 'bold',
    textDecoration: 'underline'} : undefined;
  
};

function Navigation() {
  const { isAuthenticated } = useAuth();

  return (
    <nav
        style={{
          listStyle: 'none',
          display: 'flex',
          gap: '1rem',
          padding: 0,
        }}
      >
          <NavLink to="/about" style={navLinkStyle}>
            About
          </NavLink>
      
        {isAuthenticated && (
          <>
              <NavLink to="/todos" style={navLinkStyle}>
                Todos
              </NavLink>
           
              <NavLink to="/profile" style={navLinkStyle}>
                Profile
              </NavLink>
          </>
        )}

        {!isAuthenticated && (
            <NavLink to="/login" style={navLinkStyle}>
              Login
            </NavLink>
        )}
      </nav>
   
  );
}

export default Navigation;
