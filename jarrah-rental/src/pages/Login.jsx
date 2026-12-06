import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Login() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await loginUser(form);
      navigate(location.state?.from?.pathname || '/cars', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return <main className="auth-page">
    <h2>Log In</h2>
    <p>Log in to book a JARRAH Rental car.</p>
    <form onSubmit={submit}>
      <label>Email:<input type="email" value={form.email} required onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Password:<input type="password" value={form.password} required minLength="8" onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
      {error && <p className="error-message">{error}</p>}
      <button type="submit" disabled={submitting}>{submitting ? 'Logging in...' : 'Log In'}</button>
    </form>
    <p className="auth-link">Do not have an account? <Link to="/signup">Create one</Link></p>
  </main>;
}

export default Login;
