import React, { useMemo, useState } from 'react';
import { useAppContext } from '../context/useAppContext';
import Title from '../components/Title';
import HotelCard from '../components/HotelCard';
import { assets } from '../assets/assets';

const SearchExplore = () => {
    const { rooms, navigate } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');

    // High-Reliability Image Mapping (Lowercased keys for safety)
    const cityImages = {
        "delhi": "https://images.unsplash.com/photo-1587474260584-1f35a491179a?q=80&w=400&auto=format&fit=crop",
        "mumbai": "https://images.unsplash.com/photo-1570160897040-30430ef2010a?q=80&w=400&auto=format&fit=crop",
        "bangalore": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=400&auto=format&fit=crop",
        "hyderabad": "https://images.unsplash.com/photo-1572431441525-037719623275?q=80&w=400&auto=format&fit=crop",
        "jaipur": "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=400&auto=format&fit=crop",
        "lucknow": "https://images.unsplash.com/photo-1605649440416-435bb188901b?q=80&w=400&auto=format&fit=crop",
        "kolkata": "https://images.unsplash.com/photo-1558431382-bb721835ca60?q=80&w=400&auto=format&fit=crop",
        "goa": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=400&auto=format&fit=crop",
        "pune": "https://images.unsplash.com/photo-1562914399-c3a77a9758a7?q=80&w=400&auto=format&fit=crop",
        "ahmedabad": "https://images.unsplash.com/photo-1594913366159-18320055dd4b?q=80&w=400&auto=format&fit=crop",
        "chennai": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=400&auto=format&fit=crop",
        "surat": "https://images.unsplash.com/photo-1622321487210-91147048383e?q=80&w=400&auto=format&fit=crop",
        "vadodara": "https://images.unsplash.com/photo-1605197736364-586119565543?q=80&w=400&auto=format&fit=crop",
        "indore": "https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=400&auto=format&fit=crop",
        "patna": "https://images.unsplash.com/photo-1616164593922-b5b6a7a0f7c2?q=80&w=400&auto=format&fit=crop",
        "thane": "https://images.unsplash.com/photo-1620601344400-98319f39000a?q=80&w=400&auto=format&fit=crop",
        "kanpur": "https://images.unsplash.com/photo-1593006526978-3330689e4726?q=80&w=400&auto=format&fit=crop",
        "nagpur": "https://images.unsplash.com/photo-1606132470659-4f7f6540608c?q=80&w=400&auto=format&fit=crop",
        "bhopal": "https://images.unsplash.com/photo-1618237912282-358bc75e9b89?q=80&w=400&auto=format&fit=crop",
        "visakhapatnam": "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=400&auto=format&fit=crop",
        "pimpri-chinchwad": "https://images.unsplash.com/photo-1562914399-c3a77a9758a7?q=80&w=400&auto=format&fit=crop",
    };

    const internationalCities = ["london", "singapore", "dubai", "new york"];

    const filteredRoomsBySearch = useMemo(() => {
        const lowTerm = searchTerm.toLowerCase().trim();
        return rooms.filter(room => {
            const city = (room?.hotel?.city || "").toLowerCase().trim();
            if (internationalCities.includes(city)) return false;

            if (!searchTerm.trim()) return true;

            return (
                (room?.hotel?.name?.toLowerCase() || "").includes(lowTerm) ||
                city.includes(lowTerm) ||
                (room?.hotel?.state?.toLowerCase() || "").includes(lowTerm) ||
                (room?.roomType?.toLowerCase() || "").includes(lowTerm)
            );
        });
    }, [rooms, searchTerm]);

    const citiesGrouped = useMemo(() => {
        const groups = {};
        filteredRoomsBySearch.forEach(room => {
            const city = room.hotel.city;
            if (!groups[city]) groups[city] = [];
            groups[city].push(room);
        });
        return groups;
    }, [filteredRoomsBySearch]);

    const cityNames = Object.keys(citiesGrouped);

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 min-h-screen bg-white'>
            
            <div className='flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16'>
                <div className='max-w-2xl'>
                    <h1 className='text-5xl md:text-7xl font-playfair font-black text-gray-900 tracking-tight'>Famous <br /><span className='text-indigo-600'>Indian Cities.</span></h1>
                    <p className='text-lg text-gray-500 mt-6'>Explore premium hotels in India's most vibrant and cultural destinations.</p>
                </div>

                <div className='relative w-full md:w-96 group'>
                    <img src={assets.searchIcon} alt="" className='absolute left-6 top-1/2 -translate-y-1/2 h-5 opacity-30 group-focus-within:opacity-100 transition-all' />
                    <input 
                        type="text" 
                        placeholder="Search city, hotel..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='w-full bg-gray-50 border border-gray-100 rounded-[2rem] pl-16 pr-8 py-5 outline-none focus:bg-white focus:border-indigo-500 transition-all text-sm font-bold shadow-sm'
                    />
                </div>
            </div>

            {!searchTerm && cityNames.length > 0 && (
                <div className='flex items-center gap-8 overflow-x-auto pb-12 no-scrollbar border-b border-gray-50'>
                    {cityNames.map(city => (
                        <div 
                            key={city}
                            onClick={() => {
                                const el = document.getElementById(`city-${city}`);
                                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className='flex flex-col items-center gap-3 cursor-pointer group min-w-[140px]'
                        >
                            <div className='w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden p-2 border-2 border-transparent group-hover:border-indigo-500 transition-all duration-700 shadow-md'>
                                <div className='w-full h-full rounded-full overflow-hidden bg-gray-100'>
                                    <img 
                                        src={cityImages[city.toLowerCase().trim()] || "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=400&auto=format&fit=crop"} 
                                        alt={city} 
                                        className='w-full h-full object-cover group-hover:scale-125 transition-all duration-1000'
                                        onError={(e) => {
                                            e.target.onerror = null; 
                                            e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=400";
                                        }}
                                    />
                                </div>
                            </div>
                            <p className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-indigo-600 transition-colors'>{city}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className='flex flex-col gap-24 mt-20'>
                {cityNames.length === 0 ? (
                    <div className='text-center py-32 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200'>
                         <div className='text-4xl mb-4'>🇮🇳</div>
                         <p className='text-gray-500 font-bold'>No Indian stays found for "{searchTerm}"</p>
                         <p className='text-sm text-gray-400 mt-1'>Try searching for cities like Mumbai, Delhi or Pune.</p>
                         <button onClick={() => setSearchTerm('')} className='mt-8 text-indigo-600 font-black uppercase tracking-widest text-xs hover:underline'>Clear Search</button>
                    </div>
                ) : (
                    cityNames.map(city => (
                        <div key={city} id={`city-${city}`} className='scroll-mt-36 animate-fade-in'>
                            <div className='flex items-center justify-between border-b border-gray-100 pb-6 mb-10'>
                                <div>
                                    <h2 className='text-4xl font-playfair font-black text-gray-900 flex items-center gap-4'>
                                        {city}
                                        <span className='text-[10px] font-black text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full uppercase tracking-widest'>
                                            {citiesGrouped[city].length} Listings
                                        </span>
                                    </h2>
                                    <p className='text-sm text-gray-400 mt-2 font-medium uppercase tracking-widest'>Discover the soul of {city} with QuickStay.</p>
                                </div>
                                <button onClick={() => navigate(`/rooms?destination=${city}`)} className='bg-gray-50 hover:bg-indigo-600 hover:text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all'>
                                    See All
                                </button>
                            </div>

                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>
                                {citiesGrouped[city].slice(0, 4).map(room => (
                                    <HotelCard key={room._id} room={room} />
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SearchExplore;
