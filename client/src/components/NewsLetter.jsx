import React, { useState } from 'react'
import { assets } from '../assets/assets'
import toast from 'react-hot-toast'
import { useAppContext } from '../context/useAppContext'

const NewsLetter = () => {

    const { axios } = useAppContext()
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubscribe = async (e) => {
        e.preventDefault();

        if (!email.trim() || !email.includes('@')) {
            toast.error("Please enter a valid email address")
            return
        }

        try {
            setLoading(true)
            const { data } = await axios.post('/api/marketing/subscribe', { email });
            if (data.success) {
                toast.success("🎉 Welcome! Check your inbox for a confirmation.");
                setEmail('');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to subscribe");
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='relative flex flex-col items-center max-w-6xl lg:w-full rounded-[2.5rem] px-6 py-20 mx-4 lg:mx-auto my-32 bg-gradient-to-br from-indigo-900 via-gray-900 to-black text-white overflow-hidden shadow-2xl'>
            
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className='relative z-10 text-center max-w-2xl'>
                <h2 className="text-4xl md:text-5xl font-playfair font-black mb-6 leading-tight">
                    Stay <span className="text-indigo-400">Inspired</span>
                </h2>
                <p className="text-gray-400 text-lg mb-10">
                    Join 10,000+ travelers getting exclusive offers and hidden destination gems directly in their inbox.
                </p>

                <form onSubmit={handleSubscribe} className='flex flex-col md:flex-row items-stretch justify-center gap-3 w-full'>
                    <input
                        type="email"
                        value={email}
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        className='bg-white/5 backdrop-blur-md px-6 py-4 border border-white/10 rounded-2xl outline-none flex-1 min-w-[300px] focus:border-indigo-500 transition-all text-lg placeholder:text-gray-600'
                        placeholder='your@email.com'
                    />

                    <button
                        type="submit"
                        className='flex items-center justify-center gap-3 group bg-indigo-600 hover:bg-indigo-700 px-10 py-4 rounded-2xl active:scale-95 transition-all shadow-xl shadow-indigo-900/20 font-black uppercase tracking-widest text-xs'
                    >
                        Subscribe
                        <img
                            src={assets.arrowIcon}
                            alt="arrow-icon"
                            className='w-4 invert group-hover:translate-x-1 transition-all'
                        />
                    </button>
                </form>

                <p className='text-gray-500 mt-8 text-xs font-medium'>
                    Zero spam. Only handpicked travel inspiration. 
                    <span className="block mt-1 opacity-60">By subscribing, you agree to our Privacy Policy.</span>
                </p>
            </div>
        </div>
    )
}

export default NewsLetter