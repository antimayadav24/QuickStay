import React from 'react'
import Title from '../components/Title'

const Cancellation = () => {
    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-50 min-h-screen'>
            <Title title="Cancellation Policy" subTitle="Clear and transparent refund rules for your peace of mind." />
            
            <div className='mt-20 max-w-4xl mx-auto space-y-8'>
                <div className='bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm'>
                    <h3 className='text-2xl font-black text-gray-800 mb-6'>Standard Policy</h3>
                    <div className='flex flex-col gap-6'>
                        <div className='flex gap-6 items-start'>
                            <div className='px-4 py-2 bg-green-50 text-green-600 rounded-xl font-black text-xs uppercase'>Full Refund</div>
                            <p className='text-sm text-gray-500'>Cancel up to **24 hours** before check-in time to receive a 100% refund of your booking amount.</p>
                        </div>
                        <div className='flex gap-6 items-start'>
                            <div className='px-4 py-2 bg-yellow-50 text-yellow-600 rounded-xl font-black text-xs uppercase'>Partial Refund</div>
                            <p className='text-sm text-gray-500'>Cancellations made within **24 hours** of check-in will incur a charge equivalent to the first night's stay.</p>
                        </div>
                        <div className='flex gap-6 items-start'>
                            <div className='px-4 py-2 bg-red-50 text-red-600 rounded-xl font-black text-xs uppercase'>No Refund</div>
                            <p className='text-sm text-gray-500'>No-shows or cancellations made after check-in time are non-refundable.</p>
                        </div>
                    </div>
                </div>

                <div className='bg-indigo-900 p-12 rounded-[3rem] text-white'>
                    <h3 className='text-2xl font-playfair font-black mb-4'>Extenuating Circumstances</h3>
                    <p className='opacity-80 leading-relaxed text-sm'>
                        In case of natural disasters, government travel restrictions, or medical emergencies, we offer a "Flexible Credit" which can be used for any future booking within 12 months, regardless of the hotel's individual policy.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Cancellation