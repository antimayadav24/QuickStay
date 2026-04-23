import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext'
import toast from 'react-hot-toast'

const MyBookings = () => {

    const { axios, getToken, user, navigate, currency } = useAppContext();
    const [bookings, setBookings] = useState([]);
    const [activeSub, setActiveSub] = useState(null);

    const fetchUserBookings = async () => {
        try {
            const { data } = await axios.get(
                '/api/bookings/user',
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );

            if (data.success) {
                setBookings(data.bookings);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handlePayment = async (bookingId) => {
        try {
            const { data } = await axios.post(
                '/api/bookings/stripe-payment',
                { bookingId },
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );

            if (data.success) {
                window.location.href = data.url;
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const fetchSubscriptions = async () => {
        try {
            const { data } = await axios.get(
                '/api/subscription/user',
                { headers: { Authorization: `Bearer ${await getToken()}` } }
            );
            if (data.success) {
                const now = Date.now();
                const active = (data.subscriptions || []).find(s => s.status === 'active' && new Date(s.endDate).getTime() > now);
                setActiveSub(active || null);
            }
        } catch {
            // non-blocking
        }
    }

    useEffect(() => {
        fetchUserBookings();
        if (user) fetchSubscriptions();
    }, [user]);

    return (
        <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
            <Title
                title='My Bookings'
                subTitle='Manage your hotel reservations easily'
                align='left'
            />

            <div className="max-w-6xl mt-6 w-full">
                <div className="border border-gray-300 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                        <p className="font-medium text-gray-800">Subscription status</p>
                        {activeSub ? (
                            <p className="text-sm text-gray-600">
                                Active until {new Date(activeSub.endDate).toDateString()}
                            </p>
                        ) : (
                            <p className="text-sm text-gray-600">No active subscription</p>
                        )}
                    </div>
                    <button
                        onClick={() => navigate('/my-subscriptions')}
                        className="px-4 py-2 text-sm border border-gray-400 rounded"
                    >
                        View subscriptions
                    </button>
                </div>
            </div>

            <div className="max-w-6xl mt-8 w-full text-gray-800">

            <div className="max-w-6xl mt-8 w-full flex flex-col gap-6 pb-20">
                {bookings.length === 0 ? (
                    <div className='text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300'>
                        <p className='text-gray-500'>No bookings yet. Start your journey today!</p>
                        <button onClick={() => navigate('/rooms')} className='mt-4 bg-gray-900 text-white px-6 py-2 rounded-full text-sm'>Explore Hotels</button>
                    </div>
                ) : (
                    bookings.map((booking) => (
                        <div key={booking._id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row">
                            
                            {/* Image Section */}
                            <div className="md:w-64 h-48 md:h-auto overflow-hidden">
                                <img
                                    className="w-full h-full object-cover"
                                    src={booking?.room?.images?.[0] || assets.defaultImage}
                                    alt="hotel-img"
                                />
                            </div>

                            {/* Content Section */}
                            <div className="flex-1 p-6 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className='flex items-center gap-2'>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                                                {booking.bookingType} stay
                                            </span>
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${booking.isPaid ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                                                {booking.isPaid ? "Paid" : "Payment Pending"}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mt-2">{booking.hotel.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <img src={assets.locationIcon} alt="" className="w-3 h-3" />
                                            <span>{booking.hotel.address}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-gray-900">{currency}{booking.totalPrice}</p>
                                        <p className="text-[10px] text-gray-400 uppercase">Inclusive of taxes</p>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-8 items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white rounded-lg shadow-sm">
                                            <img src={assets.calenderIcon} className="w-4 h-4" alt="" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Check In</p>
                                            <p className="text-sm font-bold text-gray-700">{new Date(booking.checkInDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white rounded-lg shadow-sm">
                                            <img src={assets.calenderIcon} className="w-4 h-4" alt="" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Check Out</p>
                                            <p className="text-sm font-bold text-gray-700">{new Date(booking.checkOutDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                        </div>
                                    </div>

                                    <div className="flex-1 text-right flex gap-3 justify-end">
                                        {!booking.isPaid && (
                                            <button
                                                onClick={() => handlePayment(booking._id)}
                                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                                            >
                                                PAY NOW
                                            </button>
                                        )}
                                        <button 
                                            onClick={() => toast.success("Receipt generation coming soon!")}
                                            className="bg-white text-gray-700 border border-gray-200 px-6 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors"
                                        >
                                            RECEIPT
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            </div>
        </div>
    )
}

export default MyBookings