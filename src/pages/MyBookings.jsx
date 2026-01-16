import React from 'react'

import allrooms_3 from '../assets/allrooms_3.jpg'
import allrooms_4 from '../assets/allrooms_4.jpg'
import allrooms_5 from '../assets/allrooms_5.jpg'

function MyBookings() {
    const roomsData = [
        {
            _id: "c3e86f93a9be3456cdef1234",
            user: "Nada123",
            hotel: "Royal Palace Hotel",
            city: "Paris",
            address: "Champs-Élysées, Paris, France",
            roomType: "Executive Suite",
            pricePerNight: 520,
            guests: 2,
            amenities: ["Living Area", "Sea View", "Premium WiFi", "Mini Bar"],
            images: allrooms_3,
            rating: 5,
            isAvailable: false,
            checkIn: "2025-05-01",
            checkOut: "2025-05-05",
            totalPrice: 2080,
            status: "Confirmed",
            isPaid: true,
            paymentMethod: "Credit Card",
            createdAt: "2025-04-14T11:45:00.000Z",
            updatedAt: "2025-04-14T11:45:00.000Z",
            __v: 0,
        },
        {
            _id: "d4f97a04bacf4567def01235",
            user: "Sara789",
            hotel: "Family Comfort Inn",
            city: "Istanbul",
            address: "Sultanahmet Square, Istanbul, Turkey",
            roomType: "Family Room",
            pricePerNight: 380,
            guests: 4,
            amenities: ["Two Beds", "Spacious Area", "Free WiFi"],
            images: allrooms_4,
            rating: 4,
            isAvailable: true,
            checkIn: "2025-05-10",
            checkOut: "2025-05-15",
            totalPrice: 1900,
            status: "Pending",
            isPaid: false,
            paymentMethod: "Cash",
            createdAt: "2025-04-15T08:20:00.000Z",
            updatedAt: "2025-04-15T08:20:00.000Z",
            __v: 0,
        },
        {
            _id: "e5a08b15cbd05678ef012346",
            user: "Aya456",
            hotel: "Green Garden Hotel",
            city: "Rome",
            address: "Via Nazionale, Rome, Italy",
            roomType: "Standard Room",
            pricePerNight: 250,
            guests: 2,
            amenities: ["Garden View", "Air Conditioning", "Free WiFi"],
            images: allrooms_5,
            rating: 3,
            isAvailable: true,
            checkIn: "2025-06-01",
            checkOut: "2025-06-04",
            totalPrice: 750,
            status: "Cancelled",
            isPaid: false,
            paymentMethod: "Visa",
            createdAt: "2025-04-16T12:10:00.000Z",
            updatedAt: "2025-04-16T12:10:00.000Z",
            __v: 0,
        },
    ];

    return (
        <div className='p-8 pt-40'>
            <h2 className='text-2xl font-bold mb-4 text-center'>My Bookings</h2>

            <div className='overflow-x-auto '>
                <table className='min-w-full bg-white shadow-md rounded-xl overflow-hidden'>
                    <thead className='bg-gray-100'>
                        <tr className='text-left text-gray-600 uppercase text-sm leading-normal'>
                            <th className='py-3 px-4'>User</th>
                            <th className='py-3 px-4'>image</th>
                            <th className='py-3 px-4'>Hotel</th>
                            <th className='py-3 px-4'>Guests</th>
                            <th className='py-3 px-4'>Check-In</th>
                            <th className='py-3 px-4'>Check-Out</th>
                            <th className='py-3 px-4'>Total Price</th>
                            <th className='py-3 px-4'>Status</th>
                            <th className='py-3 px-4'>Playment</th>
                        </tr>
                    </thead>
                    <tbody className='text-gray-600 text-sm'>
                        {roomsData.map((booking) => (
                            <tr key={booking._id} className='border-b border-gray-200 hover:bg-gray-50'>
                                <td className='py-3 px-4'>{booking.user}</td>
                                <td className='py-3 px-4'>
                                    <img src={booking.images} alt={booking.hotel} className='w-12 h-12 object-cover rounded-md' />
                                </td>
                                <td className='py-3 px-4'>{booking.hotel}</td>
                                <td className='py-3 px-4'>{booking.guests}</td>
                                <td className='py-3 px-4'>{new Date(booking.checkIn).toLocaleDateString()}</td>
                                <td className='py-3 px-4'>{new Date(booking.checkOut).toLocaleDateString()}</td>
                                <td className='py-3 px-4'>${booking.totalPrice}</td>
                                <td className={booking.status === "Pending" ? "text-yellow-500" : booking.status === "Confirmed" ? "text-green-500" : "text-red-500"}>{booking.status}</td>
                                <td className='py-3 px-4'>
                                    <span className={booking.isPaid ? "text-green-500" : "text-red-500"}>{booking.paymentMethod} ({booking.isPaid ? "Paid" : "UnPaid"})</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
        </div>
    )
}

export default MyBookings