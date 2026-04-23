import React from 'react';
import Title from './Title';
import { testimonials } from '../assets/assets';
import StarRating from './StarRating';

const Testimonial = () => {
    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30'>
            <Title title="What Our Guests Say" subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world." />
            <div className='flex flex-wrap items-center gap-6 mt-20'>
                {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className='bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex-1 min-w-[300px] hover:shadow-xl transition-all duration-300 group'>
                        <div className='flex items-center gap-4'>
                            <div className='relative'>
                                <img className='w-14 h-14 rounded-full object-cover border-2 border-indigo-50 shadow-inner' src={testimonial.image} alt={testimonial.name} />
                                <div className='absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white'></div>
                            </div>
                            <div>
                                <p className='font-playfair text-xl font-black text-gray-800'>{testimonial.name}</p>
                                <p className='text-xs font-bold text-gray-400 uppercase tracking-widest'>{testimonial.address}</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-1 mt-6'>
                           <StarRating rating={testimonial.rating} />
                        </div>
                        <p className='text-gray-600 mt-5 leading-relaxed italic group-hover:text-gray-900 transition-colors'>"{testimonial.review}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonial;