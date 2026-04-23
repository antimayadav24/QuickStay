import React from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";
import Title from "../components/Title";

const Experience = () => {

    const navigate = useNavigate();

    const reviews = [
        {
            name: "Rahul Sharma",
            rating: 5,
            guests: 2,
            comment: "QuickStay made my trip amazing. Booking was super easy and the property was exactly as shown!",
            location: "Himachal Stay",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
        },
        {
            name: "Priya Verma",
            rating: 4,
            guests: 3,
            comment: "Clean hotels and smooth booking experience. Highly recommended for family stays.",
            location: "Goa Beach Villa",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
        },
        {
            name: "Aman Yadav",
            rating: 5,
            guests: 2,
            comment: "Booked hotel in 2 minutes. Very fast and reliable! The Global Access Pass is a game changer.",
            location: "Jaipur Heritage",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            
            {/* HERO SECTION */}
            <div className="relative py-32 md:py-48 px-4 md:px-16 lg:px-24 xl:px-32 bg-indigo-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000')] bg-cover bg-center"></div>
                <div className="relative z-10 max-w-4xl">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-indigo-300 mb-6">Guest Stories</p>
                    <h1 className="text-5xl md:text-7xl font-playfair font-black leading-tight mb-8">
                        Exceptional stays, <br /> 
                        <span className="text-indigo-400">verified by travelers.</span>
                    </h1>
                    <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
                        Discover why thousands of travelers trust QuickStay for their most memorable journeys across India. Real reviews, real people, real luxury.
                    </p>
                </div>
            </div>

            {/* REVIEWS GRID */}
            <div className="py-24 px-4 md:px-16 lg:px-24 xl:px-32">
                <Title title="Customer Voices" subTitle="Authentic feedback from our premium community." />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
                    {reviews.map((item, index) => (
                        <div key={index} className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                            
                            {/* USER INFO */}
                            <div className="flex items-center gap-4 mb-8">
                                <img src={item.image} className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                                <div>
                                    <h3 className="font-black text-gray-900">{item.name}</h3>
                                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{item.location}</p>
                                </div>
                            </div>

                            {/* ⭐ RATING */}
                            <div className="flex items-center justify-between mb-6">
                                <StarRating rating={item.rating} />
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    {item.guests} Guests Stayed
                                </span>
                            </div>

                            {/* COMMENT */}
                            <p className="text-gray-500 leading-relaxed italic text-lg">
                                "{item.comment}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CALL TO ACTION */}
            <div className="py-24 px-4 md:px-16 lg:px-24 xl:px-32 text-center bg-gray-50">
                <div className="bg-white p-16 rounded-[4rem] shadow-sm border border-gray-100 max-w-4xl mx-auto">
                    <h3 className="text-3xl md:text-5xl font-playfair font-black text-gray-900 mb-6">
                        Ready for your own <span className="text-indigo-600">QuickStay</span>?
                    </h3>
                    <p className="text-gray-500 mb-10 max-w-xl mx-auto">
                        Book your next luxury stay in seconds and join our community of satisfied travelers.
                    </p>
                    <button
                        onClick={() => { navigate('/rooms'); window.scrollTo(0,0); }}
                        className="bg-indigo-600 hover:bg-black text-white px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl shadow-indigo-100"
                    >
                        Book Your Stay Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Experience;