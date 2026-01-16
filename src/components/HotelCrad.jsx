import React from 'react'
import hotel_1 from '../assets/hotel_1.jpg'
import hotel_2 from '../assets/hotel_2.jpg'
import hotel_3 from '../assets/hotel_3.jpg'
import hotel_4 from '../assets/hotel_4.jpg'
import hotel_5 from '../assets/hotel_5.jpg'
import hotel_6 from '../assets/hotel_6.jpg'
import { FaStar } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
function HotelCrad() {
    const hotels = [
        {
  name: "Skyline Hotel",
  rating: 4.5,
  location: "Dubai, UAE",
  price: "$180",
  image: hotel_1,
},
{
  name: "Sunset Resort",
  rating: 4.8,
  location: "Maldives",
  price: "$320",
  image: hotel_2,
},
{
  name: "Royal Palace",
  rating: 4.3,
  location: "Paris, France",
  price: "$210",
  image: hotel_3,
},
{
  name: "Palm Beach Hotel",
  rating: 4.6,
  location: "Miami, USA",
  price: "$195",
  image: hotel_4,
},
{
  name: "Mountain Escape",
  rating: 4.4,
  location: "Swiss Alps, Switzerland",
  price: "$250",
  image: hotel_5,
},
{
  name: "Desert Rose Inn",
  rating: 4.1,
  location: "Marrakech, Morocco",
  price: "$120",
  image: hotel_6,
},

    ]
  return (
    <section className='py-12 px-6'>
        <h2 className='text-3xl font-bold mb-8 text-center'>Our Featured Hotels</h2>
        <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {hotels.map((hotel, index) => (
                <div key={index} className='rounded-lg overflow-hidden shadow-lg'>
                    <img src={hotel.image} alt={hotel.name} className='w-full h-48 object-cover'/>
                    <div className='p-4'>
                        <div className='flex justify-between mb-2'>
                            <div>
                                <h3 className='text-xl font-semibold'>{hotel.name}</h3>
                                <p className='text-gray-600'><FaMapMarkerAlt className="inline text-gray-500" /> {hotel.location}</p>
                            </div>
                            <p className='text-gray-600'>{hotel.rating} <FaStar className="inline text-yellow-500" /></p>
                        </div>
                        
                        <div className='flex justify-between items-center'>
                            <p className='text-gray-800 font-bold'>{hotel.price}/night</p>
                            <button className='bg-[#e89755] text-white font-bold border-[#e89755] px-6 py-1
            rounded-full mt-4 transition-all duration-300 
            hover:bg-[#c47331] cursor-pointer'>Book Now</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default HotelCrad