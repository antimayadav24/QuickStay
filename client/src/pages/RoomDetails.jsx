import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext';
import { useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import toast from 'react-hot-toast';

const RoomDetails = () => {

    const { id } = useParams();
    const { facilityIcons, rooms, getToken, axios, navigate, user } = useAppContext();

    const [room, setRoom] = useState(null);
    const [mainImage, setMainImage] = useState(null);
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [guests, setGuests] = useState(1);
    const [isAvailable, setIsAvailable] = useState(false);
    const [bookingType, setBookingType] = useState('daily'); // daily | hourly
    const [hours, setHours] = useState(1);
    const [subscribing, setSubscribing] = useState(false);

    const estimatedTotal = (() => {
        if (!room) return 0;
        if (bookingType === 'hourly') {
            const h = Number(hours) || 0;
            return (Number(room.pricePerHour) || 0) * h;
        }
        if (!checkInDate || !checkOutDate) return 0;
        const start = new Date(checkInDate);
        const end = new Date(checkOutDate);
        const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
        return (Number(room.pricePerNight) || 0) * nights;
    })();

    // Load Room
    useEffect(() => {
        if (!rooms || rooms.length === 0) return;

        const foundRoom = rooms.find(r => r._id === id);

        if (foundRoom) {
            setRoom(foundRoom);
            setMainImage(foundRoom.images?.[0] || '');
        }
    }, [rooms, id]);

    // Check Availability
    const checkAvailability = async () => {
        try {
            if (!checkInDate) return toast.error('Please select a check-in date');

            if (bookingType === 'daily') {
                if (!checkOutDate) return toast.error('Please select a check-out date');
                if (checkInDate >= checkOutDate) return toast.error('Check-In must be before Check-Out');
            } else {
                if (!hours || Number(hours) <= 0) return toast.error('Hours must be greater than 0');
                if (!room?.pricePerHour || Number(room?.pricePerHour) <= 0) {
                    return toast.error('This room does not support hourly booking');
                }
            }

            const { data } = await axios.post('/api/bookings/check-availability', {
                room: id,
                bookingType,
                hours: bookingType === 'hourly' ? Number(hours) : undefined,
                checkInDate,
                checkOutDate: bookingType === 'daily' ? checkOutDate : undefined
            });

            if (data.success) {
                setIsAvailable(data.isAvailable);

                toast[data.isAvailable ? 'success' : 'error'](
                    data.isAvailable
                        ? 'Room is available'
                        : 'Room is not available'
                );
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // Book Room
    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();

            if (!isAvailable) {
                return checkAvailability();
            }

            const { data } = await axios.post(
                '/api/bookings/book',
                {
                    room: id,
                    checkInDate,
                    checkOutDate: bookingType === 'daily' ? checkOutDate : undefined,
                    guests,
                    bookingType,
                    hours: bookingType === 'hourly' ? Number(hours) : undefined,
                    paymentMethod: "Pay At Hotel"
                },
                {
                    headers: {
                        Authorization: `Bearer ${await getToken()}`
                    }
                }
            );

            if (data.success) {
                toast.success(data.message);
                navigate('/my-bookings');
                window.scrollTo(0, 0);
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    const subscribeToHotel = async () => {
        try {
            if (!user) return toast.error("Please login first");
            if (!room?.hotel?._id) return toast.error("Hotel not found");
            setSubscribing(true);
            const { data } = await axios.post(
                "/api/subscription/subscribe",
                { hotelId: room.hotel._id },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );
            if (data.success) window.location.href = data.url;
            else toast.error(data.message);
        } catch (e) {
            toast.error(e.response?.data?.message || e.message);
        } finally {
            setSubscribing(false);
        }
    };

    if (!room) return <p className="pt-32 text-center">Loading...</p>;

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>

            {/* Title */}
            <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
                <h1 className='text-3xl md:text-4xl font-playfair'>
                    {room?.hotel?.name}
                    <span className='text-sm'> ({room?.roomType})</span>
                </h1>
            </div>

            <div className='flex items-center gap-1 mt-2'>
                <StarRating />
                <p className='ml-2'>200+ reviews</p>
            </div>

            <div className='flex items-center gap-1 text-gray-500 mt-2'>
                <img src={assets.locationIcon} alt='location' />
                <span>{room?.hotel?.address}</span>
            </div>

            <div className='mt-4 flex items-center gap-3'>
                <button
                    type="button"
                    onClick={subscribeToHotel}
                    disabled={subscribing}
                    className='border border-gray-400 px-4 py-2 rounded'
                >
                    {subscribing ? "Redirecting..." : "Subscribe (Monthly)"}
                </button>
                <button
                    type="button"
                    onClick={() => navigate('/my-subscriptions')}
                    className='text-sm text-gray-600 underline'
                >
                    View my subscriptions
                </button>
            </div>

            {/* Images */}
            <div className='flex flex-col lg:flex-row mt-6 gap-6'>
                <div className='lg:w-1/2'>
                    <img src={mainImage} className='w-full rounded-xl' alt='room' />
                </div>

                <div className='grid grid-cols-2 gap-4 lg:w-1/2'>
                    {room?.images?.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            onClick={() => setMainImage(img)}
                            className='rounded cursor-pointer'
                            alt='room'
                        />
                    ))}
                </div>
            </div>

            {/* Amenities */}
            <div className='mt-10 flex flex-wrap gap-4'>
                {room?.amenities?.map((item, i) => (
                    <div key={i} className='flex gap-2 items-center bg-gray-100 px-3 py-2 rounded'>
                        <img src={facilityIcons[item]} className='w-5' alt='' />
                        <p>{item}</p>
                    </div>
                ))}
            </div>

            <p className='text-2xl mt-4 font-medium'>
                ${room?.pricePerNight}/night
                {!!room?.pricePerHour && (
                    <span className='text-base text-gray-500'> · ${room?.pricePerHour}/hour</span>
                )}
            </p>

            <p className='text-base text-gray-600 mt-1'>
                Estimated total: <span className='font-medium'>${estimatedTotal || 0}</span>
            </p>

            {/* Booking Form */}
            <form
                onSubmit={onSubmitHandler}
                className='mt-10 bg-white p-6 shadow rounded-xl flex flex-col md:flex-row gap-4'
            >

                <select
                    value={bookingType}
                    onChange={(e) => { setBookingType(e.target.value); setIsAvailable(false); }}
                    className='border p-2'
                >
                    <option value="daily">Book by Days</option>
                    <option value="hourly">Book by Hours</option>
                </select>

                <input
                    type='date'
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className='border p-2'
                    required
                />

                {bookingType === 'daily' ? (
                    <input
                        type='date'
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className='border p-2'
                        required
                    />
                ) : (
                    <input
                        type='number'
                        min={1}
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        className='border p-2 w-24'
                        required
                        placeholder='Hours'
                    />
                )}

                <input
                    type='number'
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className='border p-2 w-20'
                />

                <button className='bg-primary text-white px-6 py-2 rounded'>
                    {isAvailable ? "Book Now" : "Check Availability"}
                </button>
            </form>

            {/* Host */}
            <div className='mt-10 flex items-center gap-4'>
                <img
                    src={room?.hotel?.owner?.image || assets.defaultUser}
                    className='w-14 h-14 rounded-full'
                    alt='host'
                />

                <div>
                    <p>Hosted by {room?.hotel?.name}</p>
                </div>
            </div>

        </div>
    );
};

export default RoomDetails;