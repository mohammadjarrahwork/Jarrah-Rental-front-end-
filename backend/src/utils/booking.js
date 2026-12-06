const dateToUtc = (date) => new Date(`${date}T00:00:00.000Z`);

export const differenceInDays = (startDate, endDate) => {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  return Math.round((dateToUtc(endDate) - dateToUtc(startDate)) / millisecondsPerDay);
};

export const calculateBookingAmounts = ({ pickupDate, returnDate, actualReturnDate, pricePerDay }) => {
  const scheduledDays = differenceInDays(pickupDate, returnDate);
  const actualDays = actualReturnDate ? differenceInDays(pickupDate, actualReturnDate) : null;
  const refundDays = actualDays !== null && actualDays < scheduledDays ? scheduledDays - actualDays : 0;
  const lateDays = actualDays !== null && actualDays > scheduledDays ? actualDays - scheduledDays : 0;
  const totalCost = Number((pricePerDay * scheduledDays).toFixed(2));
  const refundAmount = Number((refundDays * pricePerDay).toFixed(2));
  const extraRentalAmount = Number((lateDays * pricePerDay).toFixed(2));
  const lateChargeAmount = Number((extraRentalAmount * 0.1 + extraRentalAmount).toFixed(2));

  return {
    scheduledDays,
    actualDays,
    totalCost,
    refundAmount,
    lateChargeAmount,
  };
};
