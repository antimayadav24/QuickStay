import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Footer = () => {

    const [email, setEmail] = useState('')

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim() || !email.includes('@')) {
            toast.error("Please enter a valid email")
            return
        }
        toast.success("Thank you for joining our newsletter!")
        setEmail('')
    }

    return (
        <footer className='bg-gray-950 text-gray-400 pt-20 px-6 md:px-16 lg:px-24 xl:px-32'>
            <div className='max-w-7xl mx-auto'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16'>
                    
                    {/* LOGO & ABOUT */}
                    <div className='flex flex-col gap-6'>
                        <div className='flex items-center gap-2'>
                            <img src={assets.logo} alt="logo" className='h-8 invert opacity-90' />
                            <span className="text-white font-playfair text-2xl font-black tracking-tight">QuickStay</span>
                        </div>
                        <p className='text-sm leading-relaxed max-w-xs'>
                            Discover luxury hotels, private villas and unique stays across India. Experience premium hospitality with QuickStay.
                        </p>
                        
                        {/* SOCIAL LINKS */}
                        <div className='flex items-center gap-5 mt-2'>
                            <a href="#" className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all group'>
                                <img src={assets.instagramIcon} alt="IG" className='w-5 opacity-70 group-hover:opacity-100 invert' />
                            </a>
                            <a href="#" className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all group'>
                                <img src={assets.linkendinIcon} alt="LI" className='w-5 opacity-70 group-hover:opacity-100 invert' />
                            </a>
                            <a href="#" className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all group'>
                                <img src="https://img.icons8.com/ios-filled/50/ffffff/whatsapp.png" alt="WA" className='w-5 opacity-70 group-hover:opacity-100' />
                            </a>
                            <a href="#" className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all group'>
                                <img src="https://img.icons8.com/ios-filled/50/ffffff/gmail.png" alt="GM" className='w-5 opacity-70 group-hover:opacity-100' />
                            </a>
                        </div>
                    </div>

                    {/* COMPANY */}
                    <div>
                        <h4 className='text-white font-black text-xs uppercase tracking-[0.2em] mb-8'>Company</h4>
                        <ul className='flex flex-col gap-4 text-sm font-medium'>
                            <li><Link to="/about" className='hover:text-indigo-400 transition-colors'>About Our Vision</Link></li>
                            <li><Link to="/careers" className='hover:text-indigo-400 transition-colors'>Careers</Link></li>
                            <li><Link to="/press" className='hover:text-indigo-400 transition-colors'>Press & Media</Link></li>
                            <li><Link to="/blog" className='hover:text-indigo-400 transition-colors'>Travel Blog</Link></li>
                        </ul>
                    </div>

                    {/* SUPPORT */}
                    <div>
                        <h4 className='text-white font-black text-xs uppercase tracking-[0.2em] mb-8'>Support</h4>
                        <ul className='flex flex-col gap-4 text-sm font-medium'>
                            <li><Link to="/help" className='hover:text-indigo-400 transition-colors'>Help Center</Link></li>
                            <li><Link to="/safety" className='hover:text-indigo-400 transition-colors'>Safety Guidelines</Link></li>
                            <li><Link to="/cancellation" className='hover:text-indigo-400 transition-colors'>Cancellation Policy</Link></li>
                            <li><Link to="/contact" className='hover:text-indigo-400 transition-colors'>Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* NEWSLETTER */}
                    <div className='flex flex-col gap-6'>
                        <h4 className='text-white font-black text-xs uppercase tracking-[0.2em] mb-2'>Stay Updated</h4>
                        <p className='text-sm'>Subscribe for latest hotel deals and exclusive Indian travel offers.</p>
                        <form onSubmit={handleSubscribe} className='relative group'>
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Your email address" 
                                className='w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm outline-none focus:border-indigo-500 transition-all text-white'
                            />
                            <button type="submit" className='absolute right-2 top-1.5 bottom-1.5 bg-indigo-600 text-white px-4 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all'>
                                <img src={assets.arrowIcon} alt="->" className='w-3.5 invert' />
                            </button>
                        </form>
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className='border-t border-white/5 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[12px] font-medium tracking-wide'>
                    <p>© {new Date().getFullYear()} QUICKSTAY INDIA. ALL RIGHTS RESERVED.</p>
                    
                    <div className='flex items-center gap-10'>
                        <Link to="#" className='hover:text-white transition-colors'>PRIVACY POLICY</Link>
                        <Link to="#" className='hover:text-white transition-colors'>TERMS OF SERVICE</Link>
                        <Link to="#" className='hover:text-white transition-colors'>SITEMAP</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer