import React from 'react'
import roomsData from '../allRooms';
import { useParams } from 'react-router-dom';
import { FaLocationArrow, FaStar } from 'react-icons/fa';
roomsData
function RoomDetails() {
    const { id } = useParams();
    const room = roomsData.find((room) => room._id === id);
    return (
        <div className='max-w-6xl mx-auto pt-40 px-6 pb-12'>
            {room ? (
                <div>
                    <div className='text-center'>
                        <h1 className='text-2xl font-bold mb-4'>{room.hotel}</h1>
                        <p className='mb-2'>{room.city}</p>
                        <p className='text-gray-700 mb-2 flex items-center justify-center'>
                            <FaLocationArrow /> {room.address}, {room.city}</p>
                    </div>
                    <img src={room.images} className='w-full h-96 object-cover rounded-xl shadow-md mb-6' alt="" />

                    <div className='grid sm:grid-cols-2 gap-6'>
                        <div>
                            <h2 className='font-bold'>Room Type:</h2>
                            <p className='text-gray-500'>{room.roomType}</p>

                            <h3 className='font-bold mt-4'>Amenities:</h3>
                            <ul className='list-disc list-inside text-gray-500'>
                                {room.amenities.map((amenity, index) => (
                                    <li key={index}>{amenity}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className='font-bold'>Price Per Night:</h2>
                            <p className='text-gray-500'>${room.pricePerNight}</p>

                            <h2 className='font-semibold text-xl mt-4 mb-2'>Rationg</h2>
                            <p className='text-yellow-500 flex items-center'>{
                                Array.from({ length: room.rating }, (_, i) => <FaStar key={i} />)}</p>

                            <h2 className='font-bold mt-4'>Availability:</h2>
                            <p className={room.isAvailable ? "text-green-500" : "text-red-500"}>
                                {room.isAvailable ? "Available" : "Not Available"}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <p>Room not found</p>
            )}

            <div className='mt-10'>
                <h2 className='text-xl font-semibold mb-2'>Location</h2>

                <iframe src={`https://www.google.com/maps?q=${encodeURIComponent(room ? room.address + ', ' + room.city : '')}&output=embed`}
                    width="100%" height="450" style={{ border: 0 }} className='rounded-md shadow' loading="lazy"
                     title="Hotel Location Map"  >

                </iframe>
            </div>
        </div>
    )
}

export default RoomDetails