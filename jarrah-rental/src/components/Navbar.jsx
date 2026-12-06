import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);

  const formattedCreatedAt = user?.createdAt
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(String(user.createdAt).replace(' ', 'T')))
    : 'Not available';

  const accountLabel = user?.role === 'admin' ? 'Admin Account' : 'User Account';

  const handleLogout = () => {
    setAccountOpen(false);
    logout();
  };

  return (
    <header>
      <h1>JARRAH Rental</h1>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cars">Cars</Link></li>
          <li><Link to="/about">About</Link></li>
          {user?.role !== 'admin' && <li><Link to="/contact">Contact</Link></li>}
          {isAuthenticated && user?.role !== 'admin' && <li><Link to="/contract">My Contract</Link></li>}
          {!isAuthenticated && <li><Link to="/login">Log In</Link></li>}
          {!isAuthenticated && <li><Link to="/signup">Sign Up</Link></li>}
          {isAuthenticated && (
            <li className="account-menu-item">
              <button
                className={`account-toggle ${user.role === 'admin' ? 'admin-account' : 'customer-account'}`}
                type="button"
                aria-expanded={accountOpen}
                aria-controls="account-details"
                onClick={() => setAccountOpen((current) => !current)}
              >
                <span className="account-icon" aria-hidden="true">{user.role === 'admin' ? 'A' : 'U'}</span>
                <span>{accountLabel}</span>
              </button>
              {accountOpen && (
                <div className="account-popover" id="account-details" role="dialog" aria-label="Account details">
                  <div className="account-popover-top">
                    <div className="account-popover-heading">
                      <span className="account-popover-icon" aria-hidden="true">{user.role === 'admin' ? 'A' : 'U'}</span>
                      <div>
                        <h3>{user.role === 'admin' ? 'Administrator' : 'Customer Account'}</h3>
                        <p>Signed in account information</p>
                      </div>
                    </div>
                    <button className="account-close" type="button" aria-label="Close account details" onClick={() => setAccountOpen(false)}>×</button>
                  </div>
                  <dl className="account-details-list">
                    <div><dt>Full name</dt><dd>{user.fullName}</dd></div>
                    <div><dt>Email</dt><dd>{user.email}</dd></div>
                    <div><dt>Account ID</dt><dd>#{user.id}</dd></div>
                    <div><dt>Role</dt><dd><span className="account-role">{user.role === 'admin' ? 'Admin' : 'Customer'}</span></dd></div>
                    <div><dt>Created</dt><dd>{formattedCreatedAt}</dd></div>
                  </dl>
                  {user.role === 'admin' && <Link className="account-admin-link" to="/admin" onClick={() => setAccountOpen(false)}>Open Admin Management</Link>}
                  <button className="nav-logout account-logout" type="button" onClick={handleLogout}>Log Out</button>
                </div>
              )}
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
