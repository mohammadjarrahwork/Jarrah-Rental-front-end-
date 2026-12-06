import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Signup() {
  const { signupUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signupUser(form);
      navigate('/cars', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return <main className="auth-page">
    <h2>Create Account</h2>
    <p>Register to reserve a car and manage your bookings.</p>
    <form onSubmit={submit}>
      <label>Full Name:<input type="text" value={form.fullName} required minLength="2" maxLength="120" onChange={(event) => setForm({ ...form, fullName: event.target.value })} /></label>
      <label>Email:<input type="email" value={form.email} required onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Password:<input type="password" value={form.password} required minLength="8" onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
      {error && <p className="error-message">{error}</p>}
      <button type="submit" disabled={submitting}>{submitting ? 'Creating account...' : 'Sign Up'}</button>
    </form>
    <p className="auth-link">Already registered? <Link to="/login">Log in</Link></p>
  </main>;
}

export default Signup;
