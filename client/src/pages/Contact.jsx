import React, { useState } from 'react'
import { useAppContext } from '../context/useAppContext'
import Title from '../components/Title'
import toast from 'react-hot-toast'

const Contact = () => {
    const { axios } = useAppContext()
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const { data } = await axios.post('/api/marketing/contact', formData);
            if (data.success) {
                toast.success(data.message)
                setFormData({ name: '', email: '', message: '' })
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send message")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-white'>
            <div className='flex flex-col lg:flex-row gap-20'>
                {/* INFO */}
                <div className='flex-1'>
                    <h1 className='text-5xl md:text-7xl font-playfair font-black text-gray-900 mb-8 tracking-tight'>Get in <span className='text-indigo-600'>Touch</span>.</h1>
                    <p className='text-lg text-gray-500 mb-12 max-w-md'>
                        Have a question about a booking? Or want to list your hotel? Our support team is here to help 24/7.
                    </p>

                    <div className='flex flex-col gap-8'>
                        <div className='flex gap-5 items-start'>
                            <div className='w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-xl'>📍</div>
                            <div>
                                <h4 className='font-bold text-gray-800'>Our Office</h4>
                                <p className='text-sm text-gray-400'>123 Tech Hub, MG Road, Gurgaon, Haryana 122001</p>
                            </div>
                        </div>
                        <div className='flex gap-5 items-start'>
                            <div className='w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-xl'>📞</div>
                            <div>
                                <h4 className='font-bold text-gray-800'>Phone Support</h4>
                                <p className='text-sm text-gray-400'>+91 1800 123 4567 (Toll Free)</p>
                            </div>
                        </div>
                        <div className='flex gap-5 items-start'>
                            <div className='w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-xl'>✉️</div>
                            <div>
                                <h4 className='font-bold text-gray-800'>Email Us</h4>
                                <p className='text-sm text-gray-400'>support@quickstay.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FORM */}
                <div className='flex-1'>
                    <form onSubmit={handleSubmit} className='bg-gray-50 p-10 md:p-16 rounded-[3rem] border border-gray-100 shadow-sm'>
                        <div className='flex flex-col gap-6'>
                            <div>
                                <label className='text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block'>Full Name</label>
                                <input 
                                    type="text" 
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="John Doe" 
                                    className='w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all'
                                />
                            </div>
                            <div>
                                <label className='text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block'>Email Address</label>
                                <input 
                                    type="email" 
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    placeholder="john@example.com" 
                                    className='w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all'
                                />
                            </div>
                            <div>
                                <label className='text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block'>Message</label>
                                <textarea 
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    placeholder="How can we help you?" 
                                    className='w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all resize-none'
                                />
                            </div>
                            <button type="submit" className='w-full bg-indigo-600 hover:bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-indigo-100'>
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact