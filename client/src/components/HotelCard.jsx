import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/useAppContext'
import StarRating from './StarRating'

const HotelCard = ({ room, index }) => {

    const { currency } = useAppContext()

    return (
        <Link
            to={'/rooms/' + room._id}
            onClick={() => scrollTo(0, 0)}
            className='relative max-w-72 w-full rounded-xl overflow-hidden bg-white shadow hover:shadow-lg transition'
        >

            {/* IMAGE */}
            <img
                src={room.images[0]}
                alt="hotel-img"
                className='h-48 w-full object-cover'
            />

            {/* BADGE */}
            {index % 2 === 0 && (
                <p className='px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full'>
                    Popular
                </p>
            )}

            <div className='p-4'>

                {/* NAME + RATING */}
                <div className='flex items-center justify-between'>

                    <p className='font-playfair text-lg font-medium text-gray-800'>
                        {room.hotel.name}
                    </p>

                    <StarRating rating={room.rating || 4} />

                </div>

                {/* ADDRESS */}
                <div className='flex items-center gap-1 text-sm mt-1'>
                    <img src={assets.locationIcon} alt="location" />
                    <span>{room.hotel.address}</span>
                </div>

                {/* PRICE + BUTTON */}
                <div className='flex items-center justify-between mt-4'>

                    <p>
                        <span className='text-xl text-gray-800'>
                            {currency}{room.pricePerNight}
                        </span>
                        /night
                    </p>

                    <button className='px-4 py-2 text-sm font-medium border rounded hover:bg-gray-100 transition'>
                        Book Now
                    </button>

                </div>

            </div>

        </Link>
    )
}

export default HotelCard