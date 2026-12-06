import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { sendContact } from '../services/api';

function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.fullName || '', email: user?.email || '', message: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setSubmitting(true);
    try {
      const response = await sendContact(form);
      setMessage(response.message || 'Thank you! Your message has been sent.');
      setForm((current) => ({ ...current, message: '' }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return <>
    <main>
      <h2>Contact Us</h2>
      <p>We would love to hear from you. Get in touch with us today!</p>
      <div style={{ margin: '2rem 0' }}>
        <p><strong>Email:</strong> <a href="mailto:jarrahrental1@gmail.com">jarrahrental1@gmail.com</a></p>
        <p><strong>Phone Number:</strong> +961 123 456 789</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label>Name:<input type="text" name="name" required value={form.name} placeholder="Your Full Name" onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
        <label>Email:<input type="email" name="email" required value={form.email} placeholder="Your Email Address" onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
        <label>Message:<textarea name="message" rows="5" required value={form.message} placeholder="Your message here..." onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
        <button type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'}</button>
      </form>
    </main>
    <footer><p>Copyright &copy; JARRAH RENTAL CARS 2026</p></footer>
  </>;
}

export default Contact;
