import Booking from "../models/Booking.js";

export const computeBookingWindowAndPrice = ({ bookingType = "daily", checkInDate, checkOutDate, hours, roomData }) => {
  const type = bookingType || "daily";
  let computedCheckOutDate = checkOutDate;
  let totalPrice = 0;

  if (type === "hourly") {
    const h = Number(hours);
    const start = new Date(checkInDate);
    computedCheckOutDate = new Date(start.getTime() + h * 60 * 60 * 1000);
    totalPrice = Number(roomData.pricePerHour || 0) * h;
  } else {
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
    totalPrice = Number(roomData.pricePerNight || 0) * nights;
  }

  return { computedCheckOutDate, totalPrice };
};

export const isRoomAvailable = async ({ room, checkInDate, checkOutDate }) => {
  const bookings = await Booking.find({
    room,
    checkInDate: { $lte: checkOutDate },
    checkOutDate: { $gte: checkInDate },
  }).lean();

  return bookings.length === 0;
};

