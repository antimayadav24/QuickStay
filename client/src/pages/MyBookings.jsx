import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext'
import toast from 'react-hot-toast'

const MyBookings = () => {

    const { axios, getToken, user, navigate } = useAppContext();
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

                <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3">
                    <div>Hotels</div>
                    <div>Date & Timings</div>
                    <div>Payment</div>
                </div>

                {bookings.map((booking) => (
                    <div key={booking._id} className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t">

                        <div className="flex flex-col md:flex-row">
                            <img
                                className="min-md:w-44 rounded shadow object-cover"
                                src={booking?.room?.images?.[0] || assets.defaultImage}
                                alt="hotel-img"
                            />

                            <div className="flex flex-col gap-1.5 max-md:mt-3 min-md:ml-4">
                                <p className="font-playfair text-2xl">
                                    {booking.hotel.name}
                                    <span className="font-inter text-sm">
                                        ({booking.room.roomType})
                                    </span>
                                </p>

                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <img src={assets.locationIcon} alt="" />
                                    <span>{booking.hotel.address}</span>
                                </div>

                                <div className="text-base">
                                    Total: ${booking.totalPrice}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-row md:items-center md:gap-12 mt-3 gap-8">
                            <div>
                                <p>Check-In:</p>
                                <p className="text-gray-500 text-sm">
                                    {new Date(booking.checkInDate).toDateString()}
                                </p>
                            </div>

                            <div>
                                <p>Check-Out:</p>
                                <p className="text-gray-500 text-sm">
                                    {new Date(booking.checkOutDate).toDateString()}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-start justify-center pt-3">

                            <div className="flex items-center gap-2">
                                <div className={`h-3 w-3 rounded-full ${booking.isPaid ? "bg-green-500" : "bg-red-500"}`}></div>
                                <p className={`text-sm ${booking.isPaid ? "text-green-500" : "text-red-500"}`}>
                                    {booking.isPaid ? "Paid" : "Unpaid"}
                                </p>
                            </div>

                            {!booking.isPaid && (
                                <button
                                    onClick={() => handlePayment(booking._id)}
                                    className="px-4 py-1.5 mt-4 text-xs border border-gray-400 rounded-full"
                                >
                                    Pay Now
                                </button>
                            )}
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyBookings