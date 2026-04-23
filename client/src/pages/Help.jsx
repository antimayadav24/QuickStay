import React from 'react'
import Title from '../components/Title'

const Help = () => {
    const faqs = [
        { q: "How do I book a hotel?", a: "Simply search for your destination on the home page, select a hotel, pick a room, and click 'Book Now'. You can pay online via Stripe or choose 'Pay at Hotel'." },
        { q: "What is the cancellation policy?", a: "Cancellation policies vary by hotel. Generally, you can cancel up to 24 hours before check-in for a full refund. Check the specific hotel page for details." },
        { q: "How do I become a hotel partner?", a: "Click on 'Register your hotel' in the footer, fill out the form, and our team will verify your listing within 48 hours." },
        { q: "Is my payment secure?", a: "Yes, we use Stripe for all transactions, which is PCI-DSS compliant and ensures your payment data is never stored on our servers." },
        { q: "What is the Global Access Pass?", a: "It's a subscription plan that allows you to book any room in any hotel across India for a fixed monthly fee, without additional per-night charges." }
    ]

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-50 min-h-screen'>
            <Title title="Help Center" subTitle="Everything you need to know about using QuickStay." />
            
            <div className='mt-20 max-w-4xl mx-auto flex flex-col gap-6'>
                {faqs.map((faq, i) => (
                    <div key={i} className='bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300'>
                        <h3 className='text-xl font-bold text-gray-900 mb-4 flex items-center gap-4'>
                            <span className='w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-black'>Q</span>
                            {faq.q}
                        </h3>
                        <p className='text-gray-500 leading-relaxed pl-12'>{faq.a}</p>
                    </div>
                ))}
            </div>

            <div className='mt-20 text-center bg-indigo-600 p-16 rounded-[3rem] text-white shadow-2xl shadow-indigo-100'>
                <h3 className='text-3xl font-playfair font-black mb-4'>Still have questions?</h3>
                <p className='mb-8 opacity-80'>Our support team is available 24/7 to assist you with any inquiries.</p>
                <button className='bg-white text-indigo-600 px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all'>
                    Contact Support
                </button>
            </div>
        </div>
    )
}

export default Help