import React from 'react'

export default function Hero() {
    const cites = [
        "New York",
        "Los Angeles",
        "Chicago",
        "Miami",
        "San Francisco"
    ];
    return (
        <div className='relative flex flex-col justify-center items-center p-10 
    text-white bg-[url("/src/assets/hotel_3.jpg")] 
    bg-no-repeat bg-cover bg-center h-screen'>
            <div className='absolute inset-0 bg-black/50 opacity-60'></div>

            <div className='relative z-10'>
                <div className='text-center mt-10'>
                    <h2 className='text-4xl md:text-5xl font-bold mb-4'>
                        Find Your Perfect Stay, Anywhere
                    </h2>
                    <p className='text-lg md:text-xl'>
                        Discover the best hotels and experiences around
                        the world with our easy booking platform.
                    </p>
                    <button className='bg-[#e89755] text-white font-bold border-[#e89755] px-8 py-2.5 
            rounded-full mt-4 transition-all duration-300 
            hover:bg-[#c47331] cursor-pointer'>
                        Book Now
                    </button>
                </div>
                <section>
                    <div className="mt-6 bg-white/80 text-black rounded-md p-4 shadow max-w-xl mx-auto">
                        <h3 className="text-sm font-medium mb-3">Book Your Stay</h3>

                        <form className="flex flex-col gap-3 text-xs">

                            {/* Destination */}
                            <div>
                                <label className="block mb-1 text-[11px]">Destination</label>
                                <input
                                    list="destination"
                                    type="text"
                                    className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none"
                                />
                                <datalist id="destination">
                                    {cites.map((city, index) => (
                                        <option key={index} value={city} />
                                    ))}
                                </datalist>
                            </div>

                            {/* Check-in & Check-out */}
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block mb-1 text-[11px]">Check-in</label>
                                    <input
                                        type="date"
                                        className="w-full px-2 py-1.5 border rounded text-xs"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-1 text-[11px]">Check-out</label>
                                    <input
                                        type="date"
                                        className="w-full px-2 py-1.5 border rounded text-xs"
                                    />
                                </div>
                            </div>

                            {/* Guests & Rooms */}
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block mb-1 text-[11px]">Guests</label>
                                    <select className="w-full px-2 py-1.5 border rounded text-xs">
                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>
                                        <option>4</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block mb-1 text-[11px]">Rooms</label>
                                    <select className="w-full px-2 py-1.5 border rounded text-xs">
                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>
                                    </select>
                                </div>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                className="mt-2 bg-[#e89755] text-white py-1.5 rounded text-xs 
                                font-medium hover:bg-[#c47331] transition cursor-pointer"
                            >
                                Search Hotels
                            </button>

                        </form>
                    </div>
                </section>


            </div>
        </div>
    )
}
