import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getCars } from '../services/api';

function Car() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getCars()
      .then((data) => { if (active) setCars(data); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const brands = useMemo(() => [...new Set(cars.map((car) => car.brand))].sort(), [cars]);
  const categories = useMemo(() => [...new Set(cars.map((car) => car.category))].sort(), [cars]);
  const filteredCars = useMemo(() => cars.filter((car) => {
    const text = `${car.brand} ${car.category} ${car.name} ${(car.details || []).join(' ')}`.toLowerCase();
    return text.includes(search.toLowerCase())
      && (brand === 'all' || car.brand === brand)
      && (category === 'all' || car.category === category);
  }), [brand, cars, category, search]);

  const selectCar = (car) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/cars' } } });
      return;
    }
    localStorage.setItem('selectedcar', JSON.stringify({ id: car.id, name: car.name, price: Number(car.pricePerDay) }));
    navigate('/contract');
  };

  const clearFilters = () => { setSearch(''); setBrand('all'); setCategory('all'); };

  return <>
    <main>
      <h2>Our Collection:</h2>
      <div className="search-controls">
        <input type="text" id="searchInput" placeholder="Search By Brand Or Model" value={search} onChange={(event) => setSearch(event.target.value)} />
        <select id="filterBrand" value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="all">All brands</option>
          {brands.map((brandName) => <option key={brandName} value={brandName}>{brandName}</option>)}
        </select>
        <select id="filterCategory" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">All categories</option>
          {categories.map((categoryName) => <option key={categoryName} value={categoryName}>{categoryName}</option>)}
        </select>
        <button type="button" id="filterButton" onClick={clearFilters}>Clear Filters</button>
      </div>
      {loading && <p className="status-message">Loading cars...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && filteredCars.length === 0 && <p className="status-message">No cars match your search.</p>}
      <div className="cars-grid">
        {filteredCars.map((car) => <div className="car-card" data-brand={car.brand} data-category={car.category} key={car.id}>
          <img src={car.imageUrl} alt={car.altText} />
          <h3>{car.name}</h3>
          {(car.details || []).map((detail) => <p key={detail}>{detail}</p>)}
          <p className="category">Category: {car.category}</p>
          <p>Price: ${Number(car.pricePerDay).toFixed(2)}/day</p>
          <button className="btn" type="button" onClick={() => selectCar(car)}>Book Now</button>
        </div>)}
      </div>
    </main>
    <footer><p>Copyright &copy; JARRAH RENTAL CARS 2026</p></footer>
  </>;
}

export default Car;
