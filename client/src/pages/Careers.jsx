import React from 'react'
import Title from '../components/Title'
import toast from 'react-hot-toast'

const Careers = () => {

    const handleApply = () => {
        toast.success("Application submitted! Our HR team will contact you soon.")
    }

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-white'>
            {/* HERO */}
            <div className='text-center mb-20'>
                <h1 className='text-5xl md:text-7xl font-playfair font-black text-gray-900 mb-6'>Join the <span className='text-indigo-600'>Future</span> of Travel</h1>
                <p className='text-lg text-gray-500 max-w-2xl mx-auto'>
                    We're on a mission to redefine the Indian travel experience. Join our remote-first team and build the next generation of hospitality technology.
                </p>
            </div>

            {/* WHY US */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-12 mb-32'>
                <div className='p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100'>
                    <div className='w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-2xl'>🚀</div>
                    <h3 className='text-xl font-bold mb-3'>Fast Growth</h3>
                    <p className='text-sm text-gray-600'>Work in a high-paced environment where your ideas turn into reality in days, not months.</p>
                </div>
                <div className='p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100'>
                    <div className='w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-2xl'>🌎</div>
                    <h3 className='text-xl font-bold mb-3'>Remote First</h3>
                    <p className='text-sm text-gray-600'>We believe in talent, not geography. Work from anywhere in India with our distributed team.</p>
                </div>
                <div className='p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100'>
                    <div className='w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-2xl'>💰</div>
                    <h3 className='text-xl font-bold mb-3'>Equity & Perks</h3>
                    <p className='text-sm text-gray-600'>Competitive salaries, comprehensive health insurance, and ownership through stock options.</p>
                </div>
            </div>

            {/* POSITIONS */}
            <div>
                <Title align='left' title='Open Positions' subTitle='Find your next challenge in our growing team.' />
                
                <div className='mt-12 flex flex-col gap-4'>
                    {[
                        { role: 'Senior React Developer', team: 'Engineering', type: 'Full-time' },
                        { role: 'Product Designer', team: 'Design', type: 'Full-time' },
                        { role: 'Backend Engineer (Node.js)', team: 'Engineering', type: 'Full-time' },
                        { role: 'Customer Success Lead', team: 'Operations', type: 'Remote' }
                    ].map((job, i) => (
                        <div key={i} className='group flex items-center justify-between p-6 md:p-10 border border-gray-100 rounded-[1.5rem] hover:border-indigo-200 hover:bg-gray-50 transition-all cursor-pointer'>
                            <div>
                                <h4 className='text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors'>{job.role}</h4>
                                <p className='text-sm text-gray-400 mt-1'>{job.team} • {job.type}</p>
                            </div>
                            <button 
                                onClick={handleApply}
                                className='px-6 py-2 border border-gray-200 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all'
                            >
                                Apply Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Careers