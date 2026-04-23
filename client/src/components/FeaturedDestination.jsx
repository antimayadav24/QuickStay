import React from 'react'
import { useAppContext } from '../context/useAppContext'
import Title from './Title'
import HotelCard from './HotelCard'

const FeaturedDestination = () => {

    const { rooms, navigate } = useAppContext()

    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 py-20 bg-gradient-to-b from-slate-50 to-white'>

            {/* HEADER */}
            <Title
                title="Featured Destinations"
                subTitle="Handpicked luxury stays and top-rated hotels for your perfect getaway experience."
            />

            {/* EMPTY STATE SAFE */}
            {rooms?.length === 0 ? (
                <p className='mt-10 text-gray-500'>
                    No hotels available right now.
                </p>
            ) : (
                <>
                    {/* HOTELS GRID */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 w-full'>

                        {rooms.slice(0, 4).map((room) => (
                            <div
                                key={room._id}
                                className='transform hover:-translate-y-2 transition duration-300'
                            >
                                <HotelCard room={room} />
                            </div>
                        ))}

                    </div>

                    {/* CTA BUTTON */}
                    <button
                        onClick={() => {
                            navigate('/rooms')
                            scrollTo(0, 0)
                        }}
                        className='mt-14 px-6 py-3 text-sm font-medium bg-black text-white rounded-full hover:scale-105 transition'
                    >
                        Explore All Hotels
                    </button>
                </>
            )}

        </div>
    )
}

export default FeaturedDestination