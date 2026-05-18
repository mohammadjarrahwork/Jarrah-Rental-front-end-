import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <main>
        <section className="home">
          <h2>Welcome To Our JARRAH Rental Car Website!</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--light-gray)' }}>
            Choose from a wide range of vehicles for your journey.
          </p>
          <Link className="btn" to="/cars">View Cars</Link>
        </section>
        <section className="features container">
          <div className="feature-item">
            <h3>Affordable Rates</h3>
            <p>Competitive prices to fit your budget.</p>
          </div>
          <div className="feature-item">
            <h3>24/7 Support</h3>
            <p>We are here to help anytime, anywhere.</p>
          </div>
          <div className="feature-item">
            <h3>Wide Selection</h3>
            <p>All Cars In The World Is Here.</p>
          </div>
        </section>
      </main>
      <footer>
        <p>Copyright &copy; JARRAH RENTAL CARS 2026</p>
      </footer>
    </>
  );
};

export default Home;
