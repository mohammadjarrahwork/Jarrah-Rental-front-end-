import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { createBooking } from '../services/api';

const emptyContract = { pickup: '', returndate: '', actualReturn: '' };

const getDateDifference = (startValue, endValue) => {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(`${endValue}T00:00:00`) - new Date(`${startValue}T00:00:00`)) / millisecondsPerDay);
};

const getStoredSelectedCar = () => {
  try {
    const selected = JSON.parse(localStorage.getItem('selectedcar') || '{}');
    return { id: selected.id || '', name: selected.name || '', price: Number(selected.price || 0) };
  } catch {
    return { id: '', name: '', price: 0 };
  }
};

const money = (value) => Number(value || 0).toFixed(2);

function Contract() {
  const { user } = useAuth();
  const [selectedCar] = useState(getStoredSelectedCar);
  const [form, setForm] = useState(emptyContract);
  const [result, setResult] = useState('');
  const [contract, setContract] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const scheduledDays = useMemo(() => {
    if (!form.pickup || !form.returndate) return '';
    const difference = getDateDifference(form.pickup, form.returndate);
    return difference > 0 ? difference : '';
  }, [form.pickup, form.returndate]);

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.id]: event.target.value }));

  const generateContract = async (event) => {
    event.preventDefault();
    if (!selectedCar.id) { setResult('Please select a car from the Cars page first.'); return; }
    if (!form.pickup || !form.returndate || !scheduledDays) { setResult('Please choose a valid pick-up and return date.'); return; }
    if (form.actualReturn && getDateDifference(form.pickup, form.actualReturn) < 0) { setResult('Actual return date cannot be before pickup date.'); return; }

    setResult('');
    setSubmitting(true);
    try {
      const response = await createBooking({
        carId: selectedCar.id,
        pickupDate: form.pickup,
        returnDate: form.returndate,
        actualReturnDate: form.actualReturn || undefined,
      });
      setContract(response.data);
      setResult(response.message || 'Booking created successfully.');
    } catch (requestError) {
      setResult(requestError.message);
      setContract(null);
    } finally {
      setSubmitting(false);
    }
  };

  return <>
    <main>
      <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '20px', color: 'white' }}>JARRAH Rental Contract</div>
      {!selectedCar.id && <p className="status-message">Choose a car from the <Link to="/cars">Cars page</Link> before creating a booking.</p>}
      <form onSubmit={generateContract}>
        <label>User (Full Name):<input type="text" value={user.fullName} readOnly /></label>
        <label>Car Model:<input type="text" value={selectedCar.name} readOnly /></label>
        <label>Pick-up Date:<input type="date" id="pickup" value={form.pickup} onChange={updateField} required /></label>
        <label>Return Date:<input type="date" id="returndate" value={form.returndate} onChange={updateField} required /></label>
        <label>Actual Return Date:<input type="date" id="actualReturn" value={form.actualReturn} onChange={updateField} /></label>
        <label>Number of Days:<input type="number" value={scheduledDays} readOnly /></label>
        <button type="submit" disabled={submitting || !selectedCar.id}>{submitting ? 'Saving booking...' : 'Generate contract'}</button>
        {result && <p className={contract ? 'success-message' : 'error-message'}>{result}</p>}
      </form>

      <div id="contractOutput" style={{ textAlign: 'center' }}>
        {contract && <div style={{ border: '2px solid #333', padding: '15px', marginTop: '20px', textAlign: 'left' }}>
          <h3>Rental Agreement</h3>
          <p><strong>This agreement is made between </strong><b>{user.fullName}</b><strong> and JARRAH RENTAL.</strong></p>
          <p><strong>The customer agrees to rent the Car:</strong> <b>{contract.carName}</b>.</p>
          <p><strong>Pick-up Date:</strong> {contract.pickupDate}</p>
          <p><strong>Scheduled Return Date:</strong> {contract.returnDate}</p>
          <p><strong>Actual Return Date:</strong> {contract.actualReturnDate || 'Not provided'}</p>
          <p><strong>Scheduled Number of Days:</strong> {contract.scheduledDays}</p>
          <p><strong>Actual Number of Days:</strong> {contract.actualDays ?? 'Not provided'}</p>
          <p><strong>Price per Day:</strong> ${money(contract.pricePerDay)}</p>
          <p><strong>Amount Paid at Booking:</strong> ${money(contract.totalCost)}</p>
          <p><strong>Refund:</strong> ${money(contract.refundAmount)}</p>
          <p><strong>Late Charge:</strong> ${money(contract.lateChargeAmount)}</p>
          <p><strong>Status:</strong> {contract.status}</p>
          <p><strong>Signature:</strong> ________________________</p>
        </div>}
      </div>
      <button type="button" className="print" onClick={() => window.print()} disabled={!contract}>Print Contract</button>
    </main>
    <footer><p>Copyright &copy; JARRAH RENTAL CARS 2026</p></footer>
  </>;
}

export default Contract;
