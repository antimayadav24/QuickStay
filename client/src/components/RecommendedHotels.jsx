import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/useAppContext';
import Title from './Title';
import HotelCard from './HotelCard';

const RecommendedHotels = () => {

    const { rooms, searchedCities } = useAppContext();
    const [recommended, setRecommended] = useState([]);

    const filterHotels = () => {
        if (!rooms || !searchedCities) {
            setRecommended([]);
            return;
        }

        const filteredHotels = (rooms || []).filter((room) => {
            return (
                room?.hotel?.city &&
                (searchedCities || []).includes(room.hotel.city)
            );
        });

        setRecommended(filteredHotels);
    };

    useEffect(() => {
        filterHotels();
    }, [rooms, searchedCities]);

    if (!recommended.length) return null;

    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
            <Title
                title="Recommended Hotels"
                subTitle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences."
            />

            <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
                {recommended.slice(0, 4).map((room) => (
                    <HotelCard
                        key={room._id}
                        room={room}
                    />
                ))}
            </div>
        </div>
    );
}

export default RecommendedHotels;