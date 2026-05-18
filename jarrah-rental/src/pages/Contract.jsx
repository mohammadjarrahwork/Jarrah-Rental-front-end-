import { useMemo, useState } from 'react';

const emptyContract = {
  name: '',
  car: '',
  pickup: '',
  returndate: '',
  actualReturn: '',
};
//The JS Code//
const getDateDifference = (startValue, endValue) => {
  const start = new Date(startValue);
  const end = new Date(endValue);
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / millisecondsPerDay);
};

const getStoredSelectedCar = () => {
  if (typeof window === 'undefined') return { name: '', price: 0 };

  const stored = localStorage.getItem('selectedcar');
  if (!stored) return { name: '', price: 0 };

  try {
    const selectedCar = JSON.parse(stored);
    return {
      name: selectedCar?.name || '',
      price: Number(selectedCar?.price || 0),
    };
  } catch {
    return { name: stored, price: 0 };
  }
};

function Contract() {
  const [selectedCar] = useState(getStoredSelectedCar);
  const [form, setForm] = useState(() => ({ ...emptyContract, car: selectedCar.name }));
  const [result, setResult] = useState('');
  const [contract, setContract] = useState(null);
  const pricePerDay = selectedCar.price;

  const scheduledDays = useMemo(() => {
    if (!form.pickup || !form.returndate) return '';
    const diffDays = getDateDifference(form.pickup, form.returndate);
    return diffDays > 0 ? diffDays : '';
  }, [form.pickup, form.returndate]);

  const updateField = (event) => {
    const { id, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [id]: value }));
    if (id === 'actualReturn' && form.pickup && value && new Date(value) < new Date(form.pickup)) {
      setResult('Actual return date cannot be before pickup date.');
    } else {
      setResult('');
    }
  };

  const generateContract = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.car.trim() || !form.pickup || !form.returndate || !scheduledDays) {
      setResult('PLEASE FILL THE CONTRACT !!!');
      setContract(null);
      return;
    }

    let refundAmount = 0;
    let lateDays = 0;
    let extraRentalAmount = 0;
    let lateFeeAmount = 0;
    let lateFeePerDay = 0;
    let lateChargeAmount = 0;
    let actualDaysText = 'Not provided';
    let refundText = 'No refund.';
    let lateText = 'No late fee.';
    const lateRows = [];

    if (form.actualReturn) {
      const actualDays = getDateDifference(form.pickup, form.actualReturn);

      if (new Date(form.actualReturn) < new Date(form.pickup)) {
        setResult('Actual return date cannot be before pickup date.');
        setContract(null);
        return;
      }

      actualDaysText = actualDays > 0 ? actualDays : 0;
      if (actualDays < scheduledDays) {
        const refundDays = scheduledDays - actualDaysText;
        refundAmount = refundDays * pricePerDay;
        refundText = `Refund due for ${refundDays} unused day(s): $${refundAmount}`;
      } else if (actualDays > scheduledDays) {
        lateDays = actualDays - scheduledDays;
        extraRentalAmount = lateDays * pricePerDay;
        lateFeePerDay = pricePerDay * 0.10;
        lateFeeAmount = lateDays * lateFeePerDay;
        lateChargeAmount = extraRentalAmount + lateFeeAmount;
        const scheduledReturnDate = new Date(form.returndate);

        for (let day = 1; day <= lateDays; day += 1) {
          const lateDate = new Date(scheduledReturnDate);
          lateDate.setDate(scheduledReturnDate.getDate() + day);
          lateRows.push({
            day,
            date: lateDate.toISOString().split('T')[0],
            total: pricePerDay + lateFeePerDay,
          });
        }

        lateText = `Late return charge for ${lateDays} extra day(s): $${extraRentalAmount.toFixed(2)} extra rental + $${lateFeeAmount.toFixed(2)} late fee = $${lateChargeAmount.toFixed(2)}`;
      }
    }

    const totalCost = pricePerDay * scheduledDays;
    setResult('');
    setContract({
      ...form,
      scheduledDays,
      actualDaysText,
      refundAmount,
      lateDays,
      extraRentalAmount,
      lateFeeAmount,
      lateFeePerDay,
      lateChargeAmount,
      lateRows,
      refundText,
      lateText,
      totalCost,
      totalPaidAfterRefund: totalCost - refundAmount,
      totalDueAfterLateFees: totalCost + lateChargeAmount,
    });
    alert('Thank you! Your contract has been successfully generated.');
  };

  return (
    <>
      <main>
        <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '20px', color: 'white' }}>
          JARRAH Rental Contract
        </div>
        <form onSubmit={generateContract}>
          <label>
            User (Full Name):
            <input type="text" id="name" placeholder="Full name" value={form.name} onChange={updateField} />
          </label>
          <label>
            Car Model:
            <input type="text" id="car" placeholder="Car model" value={form.car} onChange={updateField} />
          </label>
          <label>
            Pick-up Date:
            <input type="date" id="pickup" value={form.pickup} onChange={updateField} />
          </label>
          <label>
            Return Date:
            <input type="date" id="returndate" value={form.returndate} onChange={updateField} />
          </label>
          <label>
            Actual Return Date:
            <input type="date" id="actualReturn" value={form.actualReturn} onChange={updateField} />
          </label>
          <label>
            Number of Days:
            <input type="number" id="days" placeholder="Number of days" value={scheduledDays} readOnly />
          </label>
          <button type="submit">Generate contract</button>
          <p id="result" style={{ color: '#d1002f', fontWeight: 'bold', marginTop: '1rem' }}>{result}</p>
        </form>

        <div id="contractOutput" style={{ textAlign: 'center' }}>
          {contract && (
            <div style={{ border: '2px solid #333', padding: '15px', marginTop: '20px', textAlign: 'left' }}>
              <h3>Rental Agreements</h3>
              <p><strong>This agreement is made between </strong><b>{contract.name}</b><strong> and JARRAH RENTAL.</strong></p>
              <p><strong>The customer agrees to rent the Car:</strong> <b>{contract.car}</b>.</p>
              <p><strong>Pick-up Date:</strong> {contract.pickup}</p>
              <p><strong>Scheduled Return Date:</strong> {contract.returndate}</p>
              <p><strong>Actual Return Date:</strong> {contract.actualReturn || 'Not provided'}</p>
              <p><strong>Scheduled Number of Days:</strong> {contract.scheduledDays}</p>
              <p><strong>Actual Number of Days:</strong> {contract.actualDaysText}</p>
              <p><strong>Price per Day:</strong> ${pricePerDay}</p>
              <p><strong>Amount Paid at Booking:</strong> ${contract.totalCost}</p>
              <p><strong>Refund:</strong> ${contract.refundAmount}</p>
              <p><strong>Late Days:</strong> {contract.lateDays}</p>
              <p><strong>Extra Rental Charge:</strong> ${contract.extraRentalAmount.toFixed(2)}</p>
              <p><strong>Late Fee:</strong> ${contract.lateFeeAmount.toFixed(2)}</p>
              <p><strong>Total Late Charge:</strong> ${contract.lateChargeAmount.toFixed(2)}</p>
              {contract.lateRows.length > 0 && (
                <>
                  <p><strong>Extra Rental Per Delayed Day:</strong> ${pricePerDay.toFixed(2)}</p>
                  <p><strong>Late Fee Per Delayed Day:</strong> 10% of ${pricePerDay} = ${contract.lateFeePerDay.toFixed(2)}</p>
                  <ul>
                    {contract.lateRows.map((row) => (
                      <li key={row.day}>
                        Delay day {row.day} ({row.date}): ${pricePerDay.toFixed(2)} extra rental + ${contract.lateFeePerDay.toFixed(2)} late fee = ${row.total.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p><strong>Total Paid After Refund:</strong> ${contract.totalPaidAfterRefund}</p>
              <p><strong>Total Due After Late Fees:</strong> ${contract.totalDueAfterLateFees.toFixed(2)}</p>
              <p><em>{contract.refundText}</em></p>
              <p><em>{contract.lateText}</em></p>
              <p><strong>Signature:</strong> ________________________</p>
            </div>
          )}
        </div>
        <button type="button" className="print" onClick={() => window.print()}>Print Contract</button>
      </main>
      <footer>
        <p>Copyright&copy;JARRAH RENTAL CARS 2026</p>
      </footer>
    </>
  );
}

export default Contract;
