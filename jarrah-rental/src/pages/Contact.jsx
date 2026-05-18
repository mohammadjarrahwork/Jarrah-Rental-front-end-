function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Thank you! Your message has been sent.');
    event.currentTarget.reset();
  };

  return (
    <>
      <main>
        <h2>Contact Us</h2>
        <p>We would love to hear from you. Get in touch with us today!</p>
        <div style={{ margin: '2rem 0' }}>
          <p><strong>Email:</strong> <a href="mailto:JARRAHRental@gmail.com">JARRAHRental@gmail.com</a></p>
          <p><strong>Phone Number:</strong> +961 123 456 789</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input type="text" name="name" required placeholder="Your Full Name" />
          </label>
          <label>
            Email:
            <input type="email" name="email" required placeholder="Your Email Address" />
          </label>
          <label>
            Message:
            <textarea name="message" rows="5" required placeholder="Your message here..." />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </main>
      <footer>
        <p>Copyright &copy; JARRAH RENTAL CARS 2026</p>
      </footer>
    </>
  );
}

export default Contact;
