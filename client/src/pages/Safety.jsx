import React from 'react'
import Title from '../components/Title'

const Safety = () => {
    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-white min-h-screen'>
            <Title title="Safety Information" subTitle="Your safety and security are our top priorities." />
            
            <div className='mt-20 grid grid-cols-1 md:grid-cols-2 gap-12'>
                <div className='p-10 rounded-[3rem] bg-indigo-50 border border-indigo-100'>
                    <h3 className='text-2xl font-black mb-6'>Verified Properties</h3>
                    <p className='text-gray-600 leading-relaxed mb-6'>
                        Every hotel and villa listed on QuickStay undergoes a rigorous 20-point verification process by our ground team. We check for:
                    </p>
                    <ul className='flex flex-col gap-3 text-sm font-bold text-gray-700'>
                        <li>✅ Fire Safety Compliance</li>
                        <li>✅ CCTV Surveillance in Public Areas</li>
                        <li>✅ Verified Staff Backgrounds</li>
                        <li>✅ Emergency Exit Clearances</li>
                    </ul>
                </div>
                <div className='p-10 rounded-[3rem] bg-gray-50 border border-gray-100'>
                    <h3 className='text-2xl font-black mb-6'>Guest Protection</h3>
                    <p className='text-gray-600 leading-relaxed'>
                        We provide 24/7 emergency support. If your stay doesn't match the photos or you feel unsafe, we will relocate you to a premium partner property within 2 hours at no extra cost.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Safety