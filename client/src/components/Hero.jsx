import React, { useState } from 'react'
import { assets, cities } from '../assets/assets'
import { useAppContext } from '../context/useAppContext';

const Hero = () => {

    const { navigate, getToken, axios, setSearchedCities, searchedCities } = useAppContext();
    const [destination, setDestination] = useState("");

    const onSearch = async (e) => {
        e.preventDefault();

        // 1. Immediate navigation to results
        navigate(`/rooms?destination=${destination}`);

        // 2. Safe API call for recent search (only if logged in)
        try {
            if (getToken) {
                const token = await getToken();
                if (token) {
                    await axios.post('/api/user/add-search', { recentSearchedCity: destination }, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                }
            }

            // Update local state for recent searches
            setSearchedCities((prevSearchedCities) => {
                const updatedSearchedCities = [...prevSearchedCities, destination];
                if (updatedSearchedCities.length > 3) {
                    updatedSearchedCities.shift();
                }
                return updatedSearchedCities;
            });
        } catch (error) {
            console.error("Search storage error:", error.message);
            // Non-critical error, search continues
        }
    }

    return (
        <div className='relative flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-center text-white bg-[url("/src/assets/hero.png")] bg-no-repeat bg-cover bg-center h-screen overflow-hidden'>
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative z-10 flex flex-col items-center max-w-4xl">
                <p className='bg-indigo-500/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest animate-fade-in'>
                    The Ultimate Indian Stay Experience
                </p>
                
                <h1 className='font-playfair text-4xl md:text-7xl font-black mt-6 leading-tight'>
                    Your Gateway to <br /> 
                    <span className="text-indigo-400">Premium Comfort</span>
                </h1>
                
                <p className='mt-4 text-base md:text-xl text-gray-200 max-w-2xl'>
                    Handpicked luxury hotels and hourly stays across India. Experience hospitality that feels like home.
                </p>

                <form onSubmit={onSearch} className='bg-white/95 backdrop-blur-xl text-gray-700 rounded-2xl p-2 md:p-3 mt-10 flex flex-col lg:flex-row items-center gap-2 shadow-2xl w-full max-w-5xl border border-white/20'>

                    <div className="flex-1 w-full px-4 border-b lg:border-b-0 lg:border-r border-gray-100 py-2">
                        <div className='flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest'>
                            <img src={assets.locationIcon} alt="" className='h-3 opacity-50' />
                            <label htmlFor="destinationInput">Destination</label>
                        </div>
                        <input 
                            list='destinations' 
                            onChange={e => setDestination(e.target.value)} 
                            value={destination} 
                            id="destinationInput" 
                            type="text" 
                            className="w-full bg-transparent font-bold text-gray-800 py-1.5 outline-none placeholder:font-normal" 
                            placeholder="Where are you going?" 
                            required 
                        />
                        <datalist id="destinations">
                            {cities.map((city, index) => (
                                <option key={index} value={city} />
                            ))}
                        </datalist>
                    </div>

                    <div className="w-full lg:w-44 px-4 border-b lg:border-b-0 lg:border-r border-gray-100 py-2">
                        <div className='flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest'>
                            <img src={assets.calenderIcon} alt="" className='h-3 opacity-50' />
                            <label htmlFor="checkIn">Check in</label>
                        </div>
                        <input id="checkIn" type="date" className="w-full bg-transparent font-bold text-gray-800 py-1.5 outline-none" />
                    </div>

                    <div className="w-full lg:w-44 px-4 border-b lg:border-b-0 lg:border-r border-gray-100 py-2">
                        <div className='flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest'>
                            <img src={assets.calenderIcon} alt="" className='h-3 opacity-50' />
                            <label htmlFor="checkOut">Check out</label>
                        </div>
                        <input id="checkOut" type="date" className="w-full bg-transparent font-bold text-gray-800 py-1.5 outline-none" />
                    </div>

                    <div className='w-full lg:w-32 px-4 py-2'>
                        <div className='flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest'>
                            <label htmlFor="guests">Guests</label>
                        </div>
                        <input min={1} max={4} id="guests" type="number" className="w-full bg-transparent font-bold text-gray-800 py-1.5 outline-none" placeholder="1" />
                    </div>

                    <button type="submit" className='bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest text-xs px-10 py-4 rounded-xl transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 w-full lg:w-auto' >
                        <img src={assets.searchIcon} alt="searchIcon" className='h-4 invert' />
                        <span>Search</span>
                    </button>
                </form>
            </div>

            {/* Recent Searches */}
            {searchedCities?.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 mt-6">
                    <p className="text-sm font-medium text-white/80">Recent Searches:</p>
                    {searchedCities.slice(-3).reverse().map((city, index) => (
                        <button 
                            key={index}
                            onClick={() => {
                                setDestination(city);
                                navigate(`/rooms?destination=${city}`);
                            }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs hover:bg-white/20 transition-all cursor-pointer"
                        >
                            {city}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Hero