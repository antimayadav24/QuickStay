import React from 'react'
import Title from '../components/Title'

const Blog = () => {
    const posts = [
        {
            title: "Top 10 Hidden Gems in Himachal Pradesh",
            date: "May 15, 2026",
            author: "Arjun Mehta",
            image: "https://images.unsplash.com/photo-1544085311-11a028465b0c?q=80&w=800",
            category: "Travel Guides"
        },
        {
            title: "How to Travel Solo in India: A Complete Guide",
            date: "June 02, 2026",
            author: "Sneha Rao",
            image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800",
            category: "Solo Travel"
        },
        {
            title: "Why Luxury Villas are the New Trend in Goa",
            date: "June 10, 2026",
            author: "Vikram Singh",
            image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800",
            category: "Luxury"
        }
    ]

    return (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32 bg-white min-h-screen'>
            <Title title="QuickStay Blog" subTitle="Travel inspiration, hotel guides, and industry news." />
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20'>
                {posts.map((post, i) => (
                    <div key={i} className='group cursor-pointer'>
                        <div className='relative h-64 overflow-hidden rounded-[2.5rem] mb-6'>
                            <img 
                                src={post.image} 
                                alt={post.title} 
                                className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                            />
                            <div className='absolute top-5 left-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full'>
                                <p className='text-[10px] font-black uppercase tracking-widest text-gray-900'>{post.category}</p>
                            </div>
                        </div>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-3'>{post.date} • By {post.author}</p>
                        <h3 className='text-2xl font-playfair font-black text-gray-800 leading-tight group-hover:text-indigo-600 transition-colors'>
                            {post.title}
                        </h3>
                        <p className='text-sm text-gray-500 mt-4 leading-relaxed'>
                            Discover the secrets of the Himalayas with our curated list of hidden valleys and ancient villages...
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Blog