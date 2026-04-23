export const requireString = (value, field) => {
  if (typeof value !== "string" || !value.trim()) return `${field} is required`;
  return null;
};

export const requireNumber = (value, field) => {
  if (value === undefined || value === null || value === "") return `${field} is required`;
  const n = Number(value);
  if (Number.isNaN(n)) return `${field} must be a number`;
  return null;
};

export const requirePositiveInt = (value, field) => {
  const err = requireNumber(value, field);
  if (err) return err;
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0) return `${field} must be a positive integer`;
  return null;
};

export const validateHotelInput = ({ name, address, contact, city, state }) => {
  const errors = [];
  const e1 = requireString(name, "name");
  const e2 = requireString(address, "address");
  const e3 = requireString(contact, "contact");
  const e4 = requireString(city, "city");
  const e5 = requireString(state, "state");
  if (e1) errors.push(e1);
  if (e2) errors.push(e2);
  if (e3) errors.push(e3);
  if (e4) errors.push(e4);
  if (e5) errors.push(e5);
  return errors;
};

export const validateRoomInput = ({ roomType, pricePerNight, pricePerHour, amenities }) => {
  const errors = [];
  const e1 = requireString(roomType, "roomType");
  const e2 = requireNumber(pricePerNight, "pricePerNight");
  if (e1) errors.push(e1);
  if (e2) errors.push(e2);
  if (pricePerHour !== undefined && pricePerHour !== null && pricePerHour !== "") {
    const e3 = requireNumber(pricePerHour, "pricePerHour");
    if (e3) errors.push(e3);
  }
  // amenities is expected as JSON string from form-data
  if (amenities !== undefined && typeof amenities !== "string") {
    errors.push("amenities must be a JSON string");
  }
  return errors;
};

export const validateBookingInput = ({ room, checkInDate, checkOutDate, guests, bookingType, hours }) => {
  const errors = [];
  const e1 = requireString(room, "room");
  const e2 = requireString(checkInDate, "checkInDate");
  const e3 = requirePositiveInt(guests, "guests");
  if (e1) errors.push(e1);
  if (e2) errors.push(e2);
  if (e3) errors.push(e3);

  const type = bookingType || "daily";
  if (!["hourly", "daily"].includes(type)) errors.push("bookingType must be hourly or daily");

  if (type === "daily") {
    const e4 = requireString(checkOutDate, "checkOutDate");
    if (e4) errors.push(e4);
  } else {
    const e5 = requirePositiveInt(hours, "hours");
    if (e5) errors.push(e5);
  }
  return errors;
};

