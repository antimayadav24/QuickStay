import React from 'react'
import Title from './Title'
import { assets, exclusiveOffers } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const ExclusiveOffers = () => {

    const navigate = useNavigate()

    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30'>

            {/* HEADER */}
            <div className='flex flex-col md:flex-row items-center justify-between w-full'>

                <Title
                    align='left'
                    title="Exclusive Offers"
                    subTitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
                />

                <button
                    onClick={() => navigate('/rooms')}
                    className='group flex items-center gap-2 font-medium cursor-pointer max-md:mt-12'
                >
                    View All Offers
                    <img
                        className='group-hover:translate-x-1 transition-all'
                        src={assets.arrowIcon}
                        alt="arrow-icon"
                    />
                </button>

            </div>

            {/* CARDS */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>

                {exclusiveOffers.map((item) => (
                    <div
                        key={item._id}
                        className='group bg-white rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col'
                    >
                        {/* IMAGE WRAPPER */}
                        <div className='relative h-64 overflow-hidden'>
                            <img
                                src={item.image}
                                alt={item.title}
                                className='h-full w-full object-cover group-hover:scale-110 transition-transform duration-700'
                            />
                            {/* OVERLAY BADGE */}
                            <div className='absolute top-5 left-5 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-1.5 rounded-full'>
                                <p className='text-xs font-black text-white uppercase tracking-widest'>
                                    {item.priceOff}% OFF
                                </p>
                            </div>
                            {/* EXPIRY BADGE */}
                            <div className='absolute bottom-5 right-5 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-lg'>
                                <p className='text-[10px] font-bold text-white uppercase tracking-tighter'>
                                    Ends {item.expiryDate}
                                </p>
                            </div>
                        </div>

                        {/* CONTENT */}
                        <div className='p-8 flex-1 flex flex-col'>
                            <div className='flex-1'>
                                <h3 className='text-2xl font-playfair font-black text-gray-800 leading-tight'>
                                    {item.title}
                                </h3>
                                <p className='text-sm text-gray-500 mt-3 leading-relaxed'>
                                    {item.description}
                                </p>
                            </div>

                            {/* BUTTON */}
                            <button
                                onClick={() => navigate('/rooms')}
                                className='mt-8 w-full py-4 bg-gray-50 hover:bg-black hover:text-white text-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-[10px]'
                            >
                                Claim This Offer
                                <img
                                    className='w-3 transition-all group-hover:translate-x-1 group-hover:invert'
                                    src={assets.arrowIcon}
                                    alt="arrow"
                                />
                            </button>
                        </div>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default ExclusiveOffers