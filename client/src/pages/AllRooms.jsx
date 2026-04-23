import { useState, useMemo } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext'
import StarRating from '../components/StarRating'
import { useSearchParams } from 'react-router-dom'

const CheckBox = ({ label, selected = true, onChange = () => { } }) => {
    return (
        <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
            <input type="checkbox" checked={selected} onChange={(e) => onChange(e.target.checked, label)} />
            <span className='font-light select-none'>{label}</span>
        </label>
    )
}

const RadioButton = ({ label, selected = true, onChange = () => { } }) => {
    return (
        <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
            <input type="radio" name="sortOption" checked={selected} onChange={() => onChange(label)} />
            <span className="font-light select-none">{label}</span>
        </label>
    );
}

const AllRooms = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const { facilityIcons, navigate, rooms, currency } = useAppContext();
    const [openFilters, setOpenFilters] = useState(false);

    // State for managing the selected filters
    const [selectedFilters, setSelectedFilters] = useState({
        roomType: [],
        priceRange: [],
    });
    const [selectedSort, setSelectedSort] = useState('');

    const roomTypes = [
        "Single Bed",
        "Double Bed",
        "Luxury Room",
        "Family Suite",
    ];

    const priceRanges = [
        '0 to 1000',
        '1000 to 3000',
        '3000 to 6000',
        '6000 to 10000',
        '10000 to 50000',
    ];

    const sortOptions = [
        "Price Low to High",
        "Price High to Low",
        "Newest First"
    ];


    // Handle changes for filters and sorting
    const handleFilterChange = (checked, value, type) => {
        setSelectedFilters((prevFilters) => {
            const updatedFilters = { ...prevFilters };
            if (checked) {
                updatedFilters[type].push(value);
            } else {
                updatedFilters[type] = updatedFilters[type].filter(item => item !== value);
            }
            return updatedFilters;
        });
    }

    const handleSortChange = (sortOption) => {
        setSelectedSort(sortOption);
    }

    // Function to check if a room matches the selected room types
    const matchesRoomType = (room) => {
        return selectedFilters.roomType.length === 0 || selectedFilters.roomType.includes(room.roomType);
    };

    // Function to check if a room matches the selected price ranges
    const matchesPriceRange = (room) => {
        return selectedFilters.priceRange.length === 0 || selectedFilters.priceRange.some(range => {
            const [min, max] = range.split(' to ').map(Number);
            return room.pricePerNight >= min && room.pricePerNight <= max;
        });
    };

    // Function to sort rooms based on the selected sort option
    const sortRooms = (a, b) => {
        if (selectedSort === 'Price Low to High') {
            return a.pricePerNight - b.pricePerNight;
        }
        if (selectedSort === 'Price High to Low') {
            return b.pricePerNight - a.pricePerNight;
        }
        if (selectedSort === 'Newest First') {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
        return 0;
    };

    // Filter Destination
    const filterDestination = (room) => {
        const destination = searchParams.get('destination');
        if (!destination) return true;
        return room.hotel.city.toLowerCase().includes(destination.toLowerCase());
    }

    // Filter and sort rooms based on the selected filters and sort option
    const filteredRooms = useMemo(() => {
        return rooms
            .filter(room => matchesRoomType(room) && matchesPriceRange(room) && filterDestination(room))
            .sort(sortRooms);
    }, [rooms, selectedFilters, selectedSort, searchParams]);

    // Clear all filters
    const clearFilters = () => {
        setSelectedFilters({
            roomType: [],
            priceRange: [],
        });
        setSelectedSort('')
        setSearchParams({});
    }

    return (
        <div className='flex flex-col lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32 gap-10'>
            
            {/* Filters Sidebar */}
            <div className="bg-white w-full lg:w-72 border border-gray-200 rounded-xl shadow-sm overflow-hidden sticky top-36">
                <div className={`flex items-center justify-between px-5 py-4 border-b border-gray-100`}>
                    <p className='text-sm font-bold text-gray-800 uppercase tracking-wider'>Filters</p>
                    <button onClick={clearFilters} className='text-xs font-medium text-indigo-600 hover:underline'>CLEAR ALL</button>
                </div>
                
                <div className='p-5 flex flex-col gap-8'>
                    <div>
                        <p className='text-xs font-bold text-gray-400 uppercase mb-3'>Room Type</p>
                        <div className='flex flex-wrap gap-2'>
                            {roomTypes.map((room, index) => (
                                <button 
                                    key={index}
                                    onClick={() => handleFilterChange(!selectedFilters.roomType.includes(room), room, 'roomType')}
                                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${selectedFilters.roomType.includes(room) ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                                >
                                    {room}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className='text-xs font-bold text-gray-400 uppercase mb-3'>Price Range</p>
                        {priceRanges.map((range, index) => (
                            <CheckBox key={index} label={`${currency} ${range}`} selected={selectedFilters.priceRange.includes(range)} onChange={(checked) => handleFilterChange(checked, range, 'priceRange')} />
                        ))}
                    </div>

                    <div>
                        <p className='text-xs font-bold text-gray-400 uppercase mb-3'>Sort By</p>
                        <select 
                            value={selectedSort} 
                            onChange={(e) => setSelectedSort(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm outline-none"
                        >
                            <option value="">Default Sort</option>
                            {sortOptions.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className='flex-1 w-full'>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <h1 className='font-playfair text-4xl font-bold text-gray-800'>Available Stays</h1>
                        <p className='text-sm text-gray-500 mt-2'>Found {filteredRooms.length} properties matching your search</p>
                    </div>
                    {searchParams.get('destination') && (
                        <div className='bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 flex items-center gap-2'>
                            <span className='text-xs font-medium text-indigo-600'>Searching in: <span className='font-bold'>{searchParams.get('destination')}</span></span>
                            <button onClick={() => setSearchParams({})} className='text-indigo-400 hover:text-indigo-600'>✕</button>
                        </div>
                    )}
                </div>

                {filteredRooms.length === 0 ? (
                    <div className='text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300'>
                        <p className='text-gray-500'>No rooms found matching these filters.</p>
                        <button onClick={clearFilters} className='mt-4 text-indigo-600 font-medium'>Reset Filters</button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20'>
                        {filteredRooms.map((room) => (
                            <div key={room._id} className='bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col'>
                                {/* Image Wrapper */}
                                <div className="relative h-48 overflow-hidden">
                                    <img 
                                        onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }} 
                                        src={room.images[0]} 
                                        alt={room.hotel.name} 
                                        className='w-full h-full object-cover group-hover:scale-110 transition-all duration-700 cursor-pointer' 
                                    />
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
                                        {room.roomType}
                                    </div>
                                    <div className="absolute top-3 right-3 bg-indigo-600 text-white px-2 py-1 rounded text-xs font-bold shadow-md">
                                        {currency}{room.pricePerNight}
                                    </div>
                                </div>

                                <div className='p-4 flex flex-col flex-1'>
                                    <p className='text-[10px] font-bold text-indigo-500 uppercase tracking-widest'>{room.hotel.city}</p>
                                    <h3 
                                        onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }} 
                                        className='text-lg font-bold text-gray-800 mt-1 line-clamp-1 cursor-pointer hover:text-indigo-600 transition-colors'
                                    >
                                        {room.hotel.name}
                                    </h3>
                                    
                                    <div className='flex items-center gap-1 mt-2 text-[10px] text-gray-400'>
                                        <img src={assets.locationIcon} alt="" className='w-3 h-3 opacity-50' />
                                        <span className='line-clamp-1'>{room.hotel.address}</span>
                                    </div>

                                    <div className='flex flex-wrap gap-1 mt-4'>
                                        {room.amenities.slice(0, 3).map((item, index) => (
                                            <span key={index} className='px-2 py-1 bg-gray-50 rounded text-[9px] text-gray-500 border border-gray-100'>{item}</span>
                                        ))}
                                        {room.amenities.length > 3 && <span className='px-2 py-1 bg-gray-50 rounded text-[9px] text-gray-500 border border-gray-100'>+{room.amenities.length - 3} more</span>}
                                    </div>

                                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-50">
                                        <div className='flex items-center gap-1'>
                                            <StarRating />
                                            <span className='text-[10px] text-gray-400'>(200+)</span>
                                        </div>
                                        <button 
                                            onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
                                            className='bg-gray-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-600 transition-colors'
                                        >
                                            VIEW DETAILS
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default AllRooms;