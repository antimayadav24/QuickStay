import React from 'react'
import Title from '../components/Title'
import toast from 'react-hot-toast'

const Press = () => {
    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-50 min-h-screen'>
            <Title title="Press & Media" subTitle="QuickStay in the headlines and media updates." />
            
            <div className='mt-20 flex flex-col gap-8'>
                {[
                    { date: 'June 20, 2026', source: 'The Economic Times', title: 'QuickStay Reaches 500+ Verified Listings Across India.' },
                    { date: 'May 10, 2026', source: 'YourStory', title: 'How QuickStay is Revolutionizing Hourly Hotel Bookings.' },
                    { date: 'April 25, 2026', source: 'NDTV Gadgets', title: 'Top 5 Travel Apps to Watch Out For in 2026.' }
                ].map((item, i) => (
                    <div key={i} className='bg-white p-10 rounded-[2.5rem] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-xl transition-all'>
                        <div className='text-center md:text-left'>
                            <p className='text-xs font-black uppercase tracking-widest text-indigo-600 mb-2'>{item.source}</p>
                            <h3 className='text-2xl font-playfair font-black text-gray-800'>{item.title}</h3>
                            <p className='text-sm text-gray-400 mt-2'>{item.date}</p>
                        </div>
                        <button 
                            onClick={() => toast.success("Redirecting to full article...")}
                            className='px-8 py-3 bg-gray-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all'>Read Article</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Press