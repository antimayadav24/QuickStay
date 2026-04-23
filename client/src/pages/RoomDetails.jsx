import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext';
import { useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import toast from 'react-hot-toast';

const RoomDetails = () => {

    const { id } = useParams();
    const { facilityIcons, rooms, getToken, axios, navigate, user, currency } = useAppContext();

    const [room, setRoom] = useState(null);
    const [mainImage, setMainImage] = useState(null);
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [guests, setGuests] = useState(1);
    const [isAvailable, setIsAvailable] = useState(false);
    const [bookingType, setBookingType] = useState('daily'); // daily | hourly
    const [hours, setHours] = useState(1);
    const [subscribing, setSubscribing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('Pay At Hotel');
    const [subscriptions, setSubscriptions] = useState([]);

    const isMember = subscriptions.some(s => s.planType === 'global_monthly' && s.status === 'active');

    const fetchUserSubscriptions = async () => {
        try {
            if (!user) return;
            const { data } = await axios.get('/api/subscription/user', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            });
            if (data.success) setSubscriptions(data.subscriptions || []);
        } catch (e) {
            console.error("Failed to fetch subscriptions:", e.message);
        }
    };

    useEffect(() => {
        fetchUserSubscriptions();
    }, [user]);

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

    const taxAmount = Math.round(estimatedTotal * 0.12); // 12% GST
    const finalAmount = isMember ? 0 : estimatedTotal + taxAmount;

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
                toast[data.isAvailable ? 'success' : 'error'](data.isAvailable ? 'Room is available' : 'Room is not available');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // Book Room
    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            if (!isAvailable) return checkAvailability();

            const { data } = await axios.post(
                '/api/bookings/book',
                {
                    room: id,
                    checkInDate,
                    checkOutDate: bookingType === 'daily' ? checkOutDate : undefined,
                    guests,
                    bookingType,
                    hours: bookingType === 'hourly' ? Number(hours) : undefined,
                    paymentMethod
                },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );

            if (data.success) {
                toast.success(data.message);
                navigate('/my-bookings');
                window.scrollTo(0, 0);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    if (!room) return <div className="h-screen flex items-center justify-center"><p className="animate-pulse font-playfair text-2xl">Finding your stay...</p></div>;

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-50 min-h-screen'>
            
            {/* PROGRESS BAR */}
            <div className='max-w-6xl mx-auto mb-12 flex items-center justify-between px-4'>
                <div className='flex flex-col items-center gap-2'>
                    <div className='w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black'>1</div>
                    <span className='text-[10px] font-bold uppercase tracking-widest text-indigo-600'>Select</span>
                </div>
                <div className='flex-1 h-0.5 bg-indigo-100 mx-4'></div>
                <div className='flex flex-col items-center gap-2'>
                    <div className={`w-8 h-8 rounded-full ${isAvailable ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'} flex items-center justify-center text-xs font-black transition-all`}>2</div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isAvailable ? 'text-indigo-600' : 'text-gray-400'}`}>Review</span>
                </div>
                <div className='flex-1 h-0.5 bg-gray-100 mx-4'></div>
                <div className='flex flex-col items-center gap-2 text-gray-400'>
                    <div className='w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-black'>3</div>
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Confirm</span>
                </div>
            </div>

            <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-12'>
                
                {/* LEFT: CONTENT */}
                <div className='flex-1'>
                    <div className='bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100'>
                        <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
                            <div>
                                <h1 className='text-4xl md:text-5xl font-playfair font-black text-gray-900'>{room?.hotel?.name}</h1>
                                <div className='flex items-center gap-4 mt-3'>
                                    <div className='flex items-center gap-1'><StarRating /><span className='text-sm font-bold ml-1'>4.8</span></div>
                                    <span className='text-gray-400'>•</span>
                                    <span className='text-sm text-indigo-600 font-bold underline cursor-pointer'>245 Verified Reviews</span>
                                </div>
                            </div>
                            <div className='bg-green-50 text-green-600 px-4 py-2 rounded-2xl border border-green-100'>
                                <p className='text-[10px] font-black uppercase tracking-widest'>QuickStay Verified</p>
                            </div>
                        </div>

                        {/* ADDRESS */}
                        <div className='flex items-center gap-2 text-gray-500 mt-6 text-sm font-medium'>
                            <img src={assets.locationIcon} className='w-4 opacity-50' alt='' />
                            <span>{room?.hotel?.address}</span>
                        </div>

                        {/* IMAGES */}
                        <div className='mt-10 grid grid-cols-4 gap-4'>
                            <div className='col-span-4 lg:col-span-3 h-[400px] rounded-[2rem] overflow-hidden group'>
                                <img src={mainImage} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700' alt='' />
                            </div>
                            <div className='hidden lg:flex flex-col gap-4'>
                                {room?.images?.slice(0, 3).map((img, i) => (
                                    <div key={i} onClick={() => setMainImage(img)} className='h-32 rounded-2xl overflow-hidden cursor-pointer hover:ring-2 ring-indigo-500 transition-all'>
                                        <img src={img} className='w-full h-full object-cover' alt='' />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* AMENITIES */}
                        <div className='mt-12'>
                            <h3 className='text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6'>Popular Amenities</h3>
                            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                                {room?.amenities?.map((item, i) => (
                                    <div key={i} className='flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:bg-indigo-50 hover:border-indigo-100 transition-all'>
                                        <img src={facilityIcons[item]} className='w-5 opacity-60 group-hover:opacity-100 transition-all' alt='' />
                                        <span className='text-sm font-bold text-gray-700'>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* HOUSE RULES */}
                        <div className='mt-12 pt-12 border-t border-gray-100'>
                            <h3 className='text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6'>Stay Policies</h3>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 text-sm'>
                                <div className='flex gap-4'>
                                    <span className='text-xl'>🚭</span>
                                    <div>
                                        <h4 className='font-bold text-gray-800'>Non-Smoking Rooms</h4>
                                        <p className='text-gray-400 mt-1'>Smoking is strictly prohibited inside the rooms.</p>
                                    </div>
                                </div>
                                <div className='flex gap-4'>
                                    <span className='text-xl'>🕒</span>
                                    <div>
                                        <h4 className='font-bold text-gray-800'>Flexible Check-in</h4>
                                        <p className='text-gray-400 mt-1'>Check-in after 12:00 PM. Early check-in subject to availability.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: BOOKING CARD */}
                <div className='w-full lg:w-[400px]'>
                    <div className='sticky top-32 bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100'>
                        <div className='flex items-center justify-between gap-1 mb-8'>
                            <div className="flex items-end gap-1">
                                <span className='text-3xl font-black text-gray-900'>{isMember ? "₹0" : `${currency}${bookingType === 'daily' ? room?.pricePerNight : room?.pricePerHour}`}</span>
                                <span className='text-sm text-gray-400 font-bold mb-1 uppercase tracking-widest'>/{bookingType === 'daily' ? 'night' : 'hour'}</span>
                            </div>
                            {isMember && (
                                <div className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
                                    Global Pass Active
                                </div>
                            )}
                        </div>

                        <div className='flex flex-col gap-4'>
                            {/* BOOKING TYPE */}
                            <div className='flex bg-gray-50 p-1 rounded-2xl'>
                                <button 
                                    onClick={() => { setBookingType('daily'); setIsAvailable(false); }}
                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${bookingType === 'daily' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}>Full Day</button>
                                <button 
                                    onClick={() => { setBookingType('hourly'); setIsAvailable(false); }}
                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${bookingType === 'hourly' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}>Hourly</button>
                            </div>

                            {/* DATES */}
                            <div className='border border-gray-100 rounded-2xl overflow-hidden'>
                                <div className='flex items-center border-b border-gray-100'>
                                    <div className='flex-1 p-4 border-r border-gray-100'>
                                        <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1'>Check-in</label>
                                        <input type="date" value={checkInDate} onChange={e => {setCheckInDate(e.target.value); setIsAvailable(false)}} className='w-full outline-none font-bold text-sm bg-transparent' />
                                    </div>
                                    {bookingType === 'daily' && (
                                        <div className='flex-1 p-4'>
                                            <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1'>Check-out</label>
                                            <input type="date" value={checkOutDate} onChange={e => {setCheckOutDate(e.target.value); setIsAvailable(false)}} className='w-full outline-none font-bold text-sm bg-transparent' />
                                        </div>
                                    )}
                                </div>
                                {bookingType === 'hourly' && (
                                    <div className='p-4 bg-indigo-50/30'>
                                        <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1'>Duration (Hours)</label>
                                        <input type="number" min={1} value={hours} onChange={e => {setHours(e.target.value); setIsAvailable(false)}} className='w-full outline-none font-bold text-sm bg-transparent' />
                                    </div>
                                )}
                                <div className='p-4'>
                                    <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1'>Guests</label>
                                    <select value={guests} onChange={e => setGuests(e.target.value)} className='w-full outline-none font-bold text-sm bg-transparent'>
                                        {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* PAYMENT METHOD */}
                            <div className='mt-2'>
                                <label className='text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-3'>Payment Preference</label>
                                <div className='flex flex-col gap-2'>
                                    {['Pay At Hotel', 'Online Payment'].map(m => (
                                        <div key={m} onClick={() => setPaymentMethod(m)} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${paymentMethod === m ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-indigo-200'}`}>
                                            <span className={`text-sm font-bold ${paymentMethod === m ? 'text-indigo-600' : 'text-gray-600'}`}>{m}</span>
                                            <div className={`w-4 h-4 rounded-full border-2 ${paymentMethod === m ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'}`}></div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* PRICE BREAKDOWN */}
                            {estimatedTotal > 0 && (
                                <div className='mt-6 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col gap-3'>
                                    <div className='flex justify-between text-sm'>
                                        <span className='text-gray-500'>Base Price ({bookingType === 'daily' ? 'Stay' : 'Hours'})</span>
                                        <span className='font-bold text-gray-800'>{currency}{estimatedTotal}</span>
                                    </div>
                                    <div className='flex justify-between text-sm'>
                                        <span className='text-gray-500'>Service Tax (12%)</span>
                                        <span className='font-bold text-gray-800'>{currency}{taxAmount}</span>
                                    </div>
                                    <div className='h-0.5 bg-gray-200/50 my-2'></div>
                                    <div className='flex justify-between text-lg'>
                                        <span className='font-black text-gray-900'>Final Amount</span>
                                        <span className='font-black text-indigo-600'>{currency}{finalAmount}</span>
                                    </div>
                                </div>
                            )}

                            {/* ACTION BUTTON */}
                            <button 
                                onClick={onSubmitHandler}
                                className={`mt-4 w-full py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl ${isAvailable ? 'bg-black text-white hover:bg-indigo-600 shadow-indigo-100' : 'bg-indigo-600 text-white shadow-indigo-200 active:scale-95'}`}>
                                {isAvailable ? "Confirm Booking" : "Check Availability"}
                            </button>

                            <p className='text-[10px] text-center text-gray-400 font-bold uppercase mt-4 tracking-widest'>No charges until availability is confirmed</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoomDetails;