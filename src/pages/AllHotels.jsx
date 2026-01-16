import React, { useState } from 'react'
import allrooms_1 from '../assets/allrooms_1.jpg'
import allrooms_2 from '../assets/allrooms_2.jpg'
import allrooms_3 from '../assets/allrooms_3.jpg'
import allrooms_4 from '../assets/allrooms_4.jpg'
import allrooms_5 from '../assets/allrooms_5.jpg'
import { useNavigate } from 'react-router-dom'
import { FaLocationArrow } from "react-icons/fa";
function AllHotels() {
    const roomsData = [
        {
            _id: "a1f64c7197bc1234abcd9012",
            hotel: "Ocean View Resort",
            city: "Dubai",
            address: "Jumeirah Beach Road, Dubai, UAE",
            roomType: "King Suite",
            pricePerNight: 450,
            amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
            images: allrooms_1,
            rating: 4,
            isAvailable: true,
            createdAt: "2025-04-12T09:15:00.000Z",
            updatedAt: "2025-04-12T09:15:00.000Z",
            __v: 0,
        },
        {
            _id: "b2d75e8298ad2345bcde0123",
            hotel: "Skyline Grand Hotel",
            city: "New York",
            address: "5th Avenue, Manhattan, New York, USA",
            roomType: "Deluxe Room",
            pricePerNight: 320,
            amenities: ["City View", "Air Conditioning", "Free WiFi"],
            images: allrooms_2,
            rating: 2,
            isAvailable: true,
            createdAt: "2025-04-13T10:30:00.000Z",
            updatedAt: "2025-04-13T10:30:00.000Z",
            __v: 0,
        },
        {
            _id: "c3e86f93a9be3456cdef1234",
            hotel: "Royal Palace Hotel",
            city: "Paris",
            address: "Champs-Élysées, Paris, France",
            roomType: "Executive Suite",
            pricePerNight: 520,
            amenities: ["Living Area", "Sea View", "Premium WiFi", "Mini Bar"],
            images: allrooms_3,
            rating: 5,
            isAvailable: false,
            createdAt: "2025-04-14T11:45:00.000Z",
            updatedAt: "2025-04-14T11:45:00.000Z",
            __v: 0,
        },
        {
            _id: "d4f97a04bacf4567def01235",
            hotel: "Family Comfort Inn",
            city: "Istanbul",
            address: "Sultanahmet Square, Istanbul, Turkey",
            roomType: "Family Room",
            pricePerNight: 380,
            amenities: ["Two Beds", "Spacious Area", "Free WiFi"],
            images: allrooms_4,
            rating: 4,
            isAvailable: true,
            createdAt: "2025-04-15T08:20:00.000Z",
            updatedAt: "2025-04-15T08:20:00.000Z",
            __v: 0,
        },
        {
            _id: "e5a08b15cbd05678ef012346",
            hotel: "Green Garden Hotel",
            city: "Rome",
            address: "Via Nazionale, Rome, Italy",
            roomType: "Standard Room",
            pricePerNight: 250,
            amenities: ["Garden View", "Air Conditioning", "Free WiFi"],
            images: allrooms_5,
            rating: 3,
            isAvailable: true,
            createdAt: "2025-04-16T12:10:00.000Z",
            updatedAt: "2025-04-16T12:10:00.000Z",
            __v: 0,
        },
    ];

    const CheckBox = ({label , selected = false, onChange= ()=> {}}) => {
    return (
        <label className='flex gap-3 items-center cursor-pointer text-sm mt-2'>
            <input
                type="checkbox"
                checked={selected}
                onChange={(e)=>(onChange(e.target.checked, label))}
                className="mr-2"
            />
            <span className="text-gray-700 font-light select-none">{label}</span>
        </label>
    )
    }

     const RadioButton = ({label , selected = false, onChange= ()=> {}}) => {
    return (
        <label className='flex gap-3 items-center cursor-pointer text-sm mt-2'>
            <input
                type="radio" name='sortOption'
                checked={selected}
                onChange={()=>(label)}
                className="mr-2"
            />
            <span className="text-gray-700 font-light select-none">{label}</span>
        </label>
    )
    }

    const roomFilter =[
        "Singel Room",
        "Double Room",
        "Swimming Pool",
        "Family Suite",
    ]
    const priceFilter = [
        '$0 - $100',
        '$100 - $200',
        '$200 - $300',
        '$300 - $400',
    ]
    const sortOptions = [
        'Price: Low to High',
        'Price: High to Low',   
    ]
    const navigate = useNavigate();
    const [openFilter, setOpenFilter] = useState(false);
    return (
        <div className='flex flex-col-reverse lg:flex-row justify-between pt-40 px-10 items-start'>
            <div>
                <div className='flex flex-col items-center text-left'>
                    <h1 className='text-[#e89755] text-4xl md:text-2xl'>Hotel Rooms</h1>
                    <p className='text-gray-500 py-4 text-sm md:text-base text-center max-w-170'>
                        Explore our diverse selection of hotel rooms, each designed to provide comfort and luxury during your stay. Whether you're seeking a cozy single room or a spacious suite, we have options to suit every traveler's needs.
                    </p>


                </div>

                {
                    roomsData.map((room) => (
                        <div key={room._id} className='flex flex-col md:flex-row items-start py-10 gap-6
                        border-b border-gray-300 w-full'>
                            <img onClick={() => navigate(`/rooms/${room._id}`)} className='max-h-65 object-cover 
                    rounded-xl shadow-lg cursor-pointer' src={room.images} alt={room.roomType} />
                            <div className='py-4'>
                                <div className='font-bold text-xl mb-2'>{room.hotel}</div>
                                <p className="text-gray-700 text-base"> {room.city}</p>
                                <div className='flex items-center text-yellow-400 mb-2'>
                                    {
                                        Array.from({ length: room.rating }, (_, index) => (
                                            <svg key={index} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                                                <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.572-.955L10 0l2.938 5.955 6.572.955-4.755 4.635 1.123 6.545z" />
                                            </svg>
                                        ))
                                    }
                                </div>
                                <div className='text-gray-500 flex items-center gap-3'>
                                    <FaLocationArrow />
                                    <span>{room.address}</span>
                                </div>
                                <div className='mt-3'>
                                    {
                                        room.amenities.map((amenity, index) => (
                                            <small className='p-3 rounded-lg bg-gray-300 mr-2' key={index}>{amenity}</small>
                                        ))
                                    }
                                </div>
                                <p className="text-[#e89755] mt-3 font-bold">${room.pricePerNight}/Night</p>
                            </div>
                        </div>
                    ))
                }
            </div>


            <div className='w-80 border-gray-300 text-gray-600 border rounded-lg p-6 mb-10 lg:mb-0'>

                <div className={`flex justify-between items-center px-5 border-gray-500 pb-3 lg:border-b" ${openFilter && "border-b"}`}>
                    <p>FILTERS</p>

                    <div>
                        <span onClick={() => setOpenFilter(!openFilter)} className='cursor-pointer lg:hidden'>
                            {openFilter ? 'Hide' : 'Show'}
                        </span>
                        <span className='hidden lg:block'>Clear</span>
                    </div>
                </div> 

                <div className={`${openFilter ? "h-auto": "h-0 lg:h-auto"} overflow-hidden transition-all duration-700`}>
                        <div className='px-5 pt-6'>
                            <p className='text-gray-500 pb-2'>Popular Filters</p>

                            {
                                roomFilter.map((filter, index) => (
                                    <CheckBox key={index} label={filter} />
                                ))
                            }
                        </div>
                        <div className='px-5 pt-6'>
                            <p className='text-gray-500 pb-2'>Price Range</p>

                            {
                                priceFilter.map((price, index) => (
                                    <CheckBox key={index} label={price} />
                                ))
                            }
                        </div>
                        <div className='px-5 pt-6'>
                            <p className='text-gray-500 pb-2'>Sort By</p>

                            {
                                sortOptions.map((sort, index) => (
                                    <RadioButton key={index} label={sort} />
                                ))
                            }
                        </div>
                    </div>  
            </div>
        </div>
    )
}

export default AllHotels