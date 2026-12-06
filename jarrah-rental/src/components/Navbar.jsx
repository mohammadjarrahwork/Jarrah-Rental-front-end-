import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header>
      <h1>JARRAH Rental</h1>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cars">Cars</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          {isAuthenticated && <li><Link to="/contract">My Contract</Link></li>}
          {user?.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
          {!isAuthenticated && <li><Link to="/login">Log In</Link></li>}
          {!isAuthenticated && <li><Link to="/signup">Sign Up</Link></li>}
          {isAuthenticated && <li><button className="nav-logout" type="button" onClick={logout}>Log Out</button></li>}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
