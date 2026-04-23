import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/Title'
import { useAppContext } from '../../context/useAppContext'
import toast from 'react-hot-toast'

const Dashboard = () => {

    const { currency, user, getToken, axios } = useAppContext()

    const [hotelData, setHotelData] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [editInputs, setEditInputs] = useState({ name: '', address: '', contact: '', city: '', state: '' });

    const [dashboardData, setDashboardData] = useState({
        bookings: [],
        totalBookings: 0,
        totalRevenue: 0,
    })

    const fetchHotelData = async () => {
        try {
            const { data } = await axios.get('/api/hotels/owner', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            });
            if (data.success) {
                setHotelData(data.data);
                setEditInputs(data.data);
            }
        } catch (e) {
            console.error("Hotel fetch error", e);
        }
    };

    const fetchDashboardData = async () => {
        try {
            const token = await getToken()
            const { data } = await axios.get('/api/bookings/hotel', {
                headers: { Authorization: `Bearer ${token}` }
            })
            if (data.success) setDashboardData(data.dashboardData)
            else toast.error(data.message)
        } catch (error) {
            console.error(error)
            toast.error("Failed to load dashboard")
        }
    }

    const handleUpdateHotel = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put('/api/hotels/update', editInputs, {
                headers: { Authorization: `Bearer ${await getToken()}` }
            });
            if (data.success) {
                toast.success("Hotel updated");
                setHotelData(data.data);
                setEditMode(false);
            }
        } catch (e) {
            toast.error(e.response?.data?.message || "Update failed");
        }
    };

    const handleDeleteHotel = async () => {
        if (!window.confirm("Are you sure you want to delete your hotel? This will also affect your status as a provider.")) return;
        try {
            const { data } = await axios.delete('/api/hotels/delete', {
                headers: { Authorization: `Bearer ${await getToken()}` }
            });
            if (data.success) {
                toast.success("Hotel deleted");
                window.location.href = '/';
            }
        } catch (e) {
            toast.error(e.response?.data?.message || "Delete failed");
        }
    };

    useEffect(() => {
        if (user) {
            fetchDashboardData();
            fetchHotelData();
        }
    }, [user])

    return (
        <div className="pb-10">

            {/* TITLE */}
            <div className="flex justify-between items-start">
                <Title
                    align='left'
                    font='outfit'
                    title='Provider Dashboard'
                    subTitle='Manage your listings and track performance.'
                />
                <button 
                    onClick={() => setEditMode(!editMode)}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200"
                >
                    {editMode ? "Cancel Edit" : "Manage Hotel"}
                </button>
            </div>

            {/* HOTEL MANAGEMENT UI */}
            {editMode && (
                <div className="bg-white border border-indigo-100 rounded-xl p-6 mb-8 shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Edit Hotel Details</h3>
                    <form onSubmit={handleUpdateHotel} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 uppercase">Hotel Name</label>
                            <input className="border w-full p-2 rounded mt-1" value={editInputs.name} onChange={e => setEditInputs({...editInputs, name: e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase">Contact</label>
                            <input className="border w-full p-2 rounded mt-1" value={editInputs.contact} onChange={e => setEditInputs({...editInputs, contact: e.target.value})} />
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-xs text-gray-500 uppercase">Address</label>
                            <input className="border w-full p-2 rounded mt-1" value={editInputs.address} onChange={e => setEditInputs({...editInputs, address: e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase">City</label>
                            <input className="border w-full p-2 rounded mt-1" value={editInputs.city} onChange={e => setEditInputs({...editInputs, city: e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase">State</label>
                            <input className="border w-full p-2 rounded mt-1" value={editInputs.state} onChange={e => setEditInputs({...editInputs, state: e.target.value})} />
                        </div>
                        <div className="md:col-span-2 flex justify-between mt-4">
                            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg">Save Changes</button>
                            <button type="button" onClick={handleDeleteHotel} className="bg-red-50 text-red-600 px-6 py-2 rounded-lg border border-red-100">Delete Hotel</button>
                        </div>
                    </form>
                </div>
            )}

            {/* STATS */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 my-10'>
                <div className='bg-white border border-gray-100 shadow-sm rounded-2xl flex p-6 hover:shadow-md transition-shadow'>
                    <div className='p-3 bg-blue-50 rounded-xl'>
                        <img className='h-6 w-6' src={assets.totalBookingIcon} alt="" />
                    </div>
                    <div className='flex flex-col ml-5'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-widest'>Total Bookings</p>
                        <p className='text-3xl font-black text-gray-800 mt-1'>{dashboardData.totalBookings || 0}</p>
                    </div>
                </div>

                <div className='bg-white border border-gray-100 shadow-sm rounded-2xl flex p-6 hover:shadow-md transition-shadow'>
                    <div className='p-3 bg-green-50 rounded-xl'>
                        <img className='h-6 w-6' src={assets.totalRevenueIcon} alt="" />
                    </div>
                    <div className='flex flex-col ml-5'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-widest'>Revenue</p>
                        <p className='text-3xl font-black text-gray-800 mt-1'>{currency}{dashboardData.totalRevenue || 0}</p>
                    </div>
                </div>

                <div className='bg-indigo-600 shadow-xl shadow-indigo-100 rounded-2xl flex p-6 text-white'>
                    <div className='p-3 bg-white/20 rounded-xl backdrop-blur-sm'>
                         <span className="text-xl font-black">QS</span>
                    </div>
                    <div className='flex flex-col ml-5'>
                        <p className='text-xs font-bold text-white/60 uppercase tracking-widest'>Growth</p>
                        <p className='text-3xl font-black mt-1'>+12.5%</p>
                    </div>
                </div>
            </div>

            {/* BOOKINGS TABLE */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden mb-20">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                    <div>
                        <h2 className='text-lg font-black text-gray-800 uppercase tracking-tighter'>Recent Bookings</h2>
                        <p className="text-xs text-gray-400">Manage your latest guest reservations</p>
                    </div>
                    <button 
                        onClick={() => toast.success("Exporting data...")}
                        className="text-xs font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors"
                    >
                        EXPORT CSV
                    </button>
                </div>

                <div className='w-full overflow-x-auto'>
                    <table className='w-full'>
                        <thead className='bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400'>
                            <tr>
                                <th className='py-5 px-8 text-left'>Guest Details</th>
                                <th className='py-5 px-8 text-left max-sm:hidden'>Room Configuration</th>
                                <th className='py-5 px-8 text-center'>Earnings</th>
                                <th className='py-5 px-8 text-center'>Status</th>
                            </tr>
                        </thead>
                        <tbody className='text-sm divide-y divide-gray-50'>
                            {!dashboardData.bookings?.length ? (
                                <tr>
                                    <td colSpan="4" className='text-center py-20 text-gray-400 italic'>
                                        No recent bookings to display.
                                    </td>
                                </tr>
                            ) : (
                                dashboardData.bookings.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className='py-5 px-8'>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-gray-800">{item?.user?.username || "Guest User"}</span>
                                                <span className="text-[10px] text-gray-400">{item?._id}</span>
                                            </div>
                                        </td>
                                        <td className='py-5 px-8 text-gray-500 max-sm:hidden'>
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                                                {item?.room?.roomType || "Standard Room"}
                                            </div>
                                        </td>
                                        <td className='py-5 px-8 text-center font-black text-gray-800'>{currency}{item?.totalPrice || 0}</td>
                                        <td className='py-5 px-8 text-center'>
                                            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${item?.isPaid ? "bg-green-50 text-green-600" : "bg-rose-50 text-rose-600"}`}>
                                                {item?.isPaid ? "Confirmed" : "Awaiting Pay"}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;