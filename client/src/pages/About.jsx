import React from "react";
import Title from "../components/Title";

const About = () => {
    return (
        <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-50">
            {/* HERO */}
            <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
                <div className="flex-1">
                    <h1 className="text-5xl md:text-7xl font-playfair font-black text-gray-900 leading-tight mb-8">
                        Redefining <span className="text-indigo-600">Hospitality</span> across India.
                    </h1>
                    <p className="text-lg text-gray-500 leading-relaxed">
                        At QuickStay, we believe travel should be seamless, inspiring, and accessible. 
                        We're building more than just a booking platform—we're creating a community where 
                        every stay tells a story.
                    </p>
                </div>
                <div className="flex-1 relative">
                    <img 
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000" 
                        alt="Luxury Stay" 
                        className="rounded-[3rem] shadow-2xl"
                    />
                    <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 hidden md:block">
                        <p className="text-3xl font-black text-indigo-600">500+</p>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Premium Hotels</p>
                    </div>
                </div>
            </div>

            {/* MISSION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
                <div>
                    <h2 className="text-3xl font-playfair font-black mb-6">Our Mission</h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        To empower travelers with technology that simplifies finding the perfect stay, while helping hotel owners grow their businesses in a digital-first world.
                    </p>
                    <div className="flex flex-col gap-4">
                        {['Verified Listings', 'Transparent Pricing', '24/7 Premium Support'].map(item => (
                            <div key={item} className="flex items-center gap-3">
                                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="font-bold text-gray-700">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="text-3xl font-playfair font-black mb-6">Our Vision</h2>
                    <p className="text-gray-600 leading-relaxed">
                        We envision a world where anyone can find their "home away from home" anywhere in India with just a few clicks. From the mountains of Himachal to the beaches of Goa, QuickStay is your gateway to discovery.
                    </p>
                </div>
            </div>

            {/* TEAM/VALUES */}
            <Title title="Our Values" subTitle="The core principles that drive everything we do." />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                {[
                    { title: 'Transparency', desc: 'No hidden fees. No surprises. Just clear, honest pricing.' },
                    { title: 'Quality First', desc: 'We handpick every hotel to ensure your stay exceeds expectations.' },
                    { title: 'Innovation', desc: 'Constantly evolving our technology to make your life easier.' }
                ].map((val, i) => (
                    <div key={i} className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                        <h3 className="text-xl font-bold mb-4">{val.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;