import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Hotel from '../models/Hotel.js';
import Room from '../models/Room.js';

dotenv.config();

const majorCities = [
    { city: "Delhi", state: "Delhi" },
    { city: "Mumbai", state: "Maharashtra" },
    { city: "Bangalore", state: "Karnataka" },
    { city: "Hyderabad", state: "Telangana" },
    { city: "Ahmedabad", state: "Gujarat" },
    { city: "Chennai", state: "Tamil Nadu" },
    { city: "Kolkata", state: "West Bengal" },
    { city: "Surat", state: "Gujarat" },
    { city: "Pune", state: "Maharashtra" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Lucknow", state: "Uttar Pradesh" },
    { city: "Kanpur", state: "Uttar Pradesh" },
    { city: "Nagpur", state: "Maharashtra" },
    { city: "Indore", state: "Madhya Pradesh" },
    { city: "Thane", state: "Maharashtra" },
    { city: "Bhopal", state: "Madhya Pradesh" },
    { city: "Visakhapatnam", state: "Andhra Pradesh" },
    { city: "Pimpri-Chinchwad", state: "Maharashtra" },
    { city: "Patna", state: "Bihar" },
    { city: "Vadodara", state: "Gujarat" },
];

const hotelNames = [
    "Grand Regency", "Royal Plaza", "Urban Stay", "Heritage Inn", "Comfort Suites",
    "Blue Lagoon", "Silver Oak", "Golden Tulip", "Ivory Tower", "Emerald Bay"
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB");

        const ownerId = "user_seed_data_owner"; // Dummy owner ID

        for (const loc of majorCities) {
            console.log(`Seeding hotels for ${loc.city}...`);
            for (let i = 0; i < 3; i++) { // Adding 3 hotels per city for now
                const hotelName = `${hotelNames[Math.floor(Math.random() * hotelNames.length)]} ${loc.city}`;
                
                const hotel = await Hotel.create({
                    name: hotelName,
                    address: `Street ${i + 1}, Main Area, ${loc.city}`,
                    contact: `+91 99887766${i}${Math.floor(Math.random() * 10)}`,
                    city: loc.city,
                    state: loc.state,
                    owner: ownerId
                });

                // Add 2 rooms per hotel
                await Room.create({
                    hotel: hotel._id,
                    roomType: "Double Bed",
                    pricePerNight: 1500 + Math.floor(Math.random() * 2000),
                    pricePerHour: 200 + Math.floor(Math.random() * 300),
                    amenities: ["Free WiFi", "Room Service", "Pool Access"],
                    images: [
                        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000",
                        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000"
                    ],
                    isAvailable: true
                });

                await Room.create({
                    hotel: hotel._id,
                    roomType: "Luxury Room",
                    pricePerNight: 4000 + Math.floor(Math.random() * 3000),
                    pricePerHour: 500 + Math.floor(Math.random() * 500),
                    amenities: ["Free WiFi", "Free Breakfast", "Room Service", "Mountain View"],
                    images: [
                        "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000",
                        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000"
                    ],
                    isAvailable: true
                });
            }
        }

        console.log("Seeding completed successfully!");
        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
