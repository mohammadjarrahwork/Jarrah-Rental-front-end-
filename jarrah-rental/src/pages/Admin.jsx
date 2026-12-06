import { useCallback, useEffect, useState } from 'react';
import { cancelBooking, createCar, deleteCar, getBookings, getCars, updateCar } from '../services/api';

const emptyCar = { brand: '', category: '', name: '', imageUrl: '', altText: '', pricePerDay: '', details: '', isAvailable: true };

function Admin() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyCar);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    const [carsData, bookingsData] = await Promise.all([getCars(), getBookings()]);
    setCars(carsData);
    setBookings(bookingsData);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([getCars(), getBookings()])
      .then(([carsData, bookingsData]) => {
        if (active) { setCars(carsData); setBookings(bookingsData); }
      })
      .catch((requestError) => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, []);

  const submitCar = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    const data = { ...form, pricePerDay: Number(form.pricePerDay), details: form.details.split('\n').map((line) => line.trim()).filter(Boolean) };
    try {
      const response = editingId ? await updateCar(editingId, data) : await createCar(data);
      setMessage(response.message);
      setForm(emptyCar);
      setEditingId(null);
      await loadData();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const editCar = (car) => {
    setEditingId(car.id);
    setForm({
      brand: car.brand,
      category: car.category,
      name: car.name,
      imageUrl: car.imageUrl,
      altText: car.altText,
      pricePerDay: car.pricePerDay,
      details: (car.details || []).join('\n'),
      isAvailable: car.isAvailable,
    });
  };

  const removeCar = async (id) => {
    if (!window.confirm('Delete this car from the fleet?')) return;
    try {
      const response = await deleteCar(id);
      setMessage(response.message);
      await loadData();
    } catch (requestError) { setError(requestError.message); }
  };

  const removeBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      const response = await cancelBooking(id);
      setMessage(response.message);
      await loadData();
    } catch (requestError) { setError(requestError.message); }
  };

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  return <main>
    <h2>Admin Management</h2>
    <p>Manage the database-backed fleet and customer bookings.</p>
    {message && <p className="success-message">{message}</p>}
    {error && <p className="error-message">{error}</p>}
    <div className="admin-grid">
      <section className="admin-panel">
        <h3>{editingId ? 'Edit Car' : 'Add Car'}</h3>
        <form onSubmit={submitCar}>
          {['brand', 'category', 'name', 'imageUrl', 'altText'].map((field) => <label key={field}>{field}:<input name={field} value={form[field]} required onChange={updateField} /></label>)}
          <label>Price per day:<input name="pricePerDay" type="number" min="0" step="0.01" value={form.pricePerDay} required onChange={updateField} /></label>
          <label>Details (one per line):<textarea name="details" rows="5" value={form.details} onChange={updateField} /></label>
          <label className="checkbox-label"><input name="isAvailable" type="checkbox" checked={form.isAvailable} onChange={updateField} /> Available for booking</label>
          <button type="submit">{editingId ? 'Update Car' : 'Create Car'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyCar); }}>Cancel Edit</button>}
        </form>
      </section>
      <section className="admin-panel">
        <h3>Fleet ({cars.length})</h3>
        <div className="admin-list">{cars.map((car) => <div className="admin-list-item" key={car.id}>
          <span><strong>{car.name}</strong><br />${Number(car.pricePerDay).toFixed(2)}/day</span>
          <span><button type="button" onClick={() => editCar(car)}>Edit</button><button type="button" onClick={() => removeCar(car.id)}>Delete</button></span>
        </div>)}</div>
      </section>
    </div>
    <section className="admin-panel booking-admin-panel">
      <h3>Bookings ({bookings.length})</h3>
      <div className="admin-list">{bookings.map((booking) => <div className="admin-list-item" key={booking.id}>
        <span><strong>{booking.carName}</strong> — {booking.customerName} ({booking.customerEmail})<br />{booking.pickupDate} to {booking.returnDate} · {booking.status}</span>
        {booking.status !== 'cancelled' && <button type="button" onClick={() => removeBooking(booking.id)}>Cancel</button>}
      </div>)}</div>
    </section>
  </main>;
}

export default Admin;
