import React from 'react'
import exclusiveOfferCardImg1 from '../assets/offer_1.jpg'
import exclusiveOfferCardImg2 from '../assets/offer_2.jpg'
import exclusiveOfferCardImg3 from '../assets/offer_3.jpg'
import exclusiveOfferCardImg4 from '../assets/offer_4.jpg'
function Offers() {

    const offers = [
        {
  _id: 1,
  title: "Summer Escape Deal",
  description: "Enjoy a refreshing summer stay with exclusive resort benefits",
  priceOff: 25,
  expiryDate: "Aug 30",
  image: exclusiveOfferCardImg1
},
{
  _id: 2,
  title: "Couple’s Special",
  description: "Relaxing package with spa services for two",
  priceOff: 20,
  expiryDate: "Sep 20",
  image: exclusiveOfferCardImg2
},
{
  _id: 3,
  title: "Family Getaway Offer",
  description: "Perfect family stay with added comfort and special services",
  priceOff: 30,
  expiryDate: "Oct 10",
  image: exclusiveOfferCardImg3
},
{
  _id: 4,
  title: "Luxury Weekend Saver",
  description: "Book a luxury weekend and save with limited-time discounts",
  priceOff: 15,
  expiryDate: "Nov 5",
  image: exclusiveOfferCardImg4
},


    ]
  return (
    <section className='py-12 px-6'>
        <div className='text-center mb-4'>
            <h2 className='text-3xl font-bold mb-8'>Exclusive Offers</h2>
            <p className='max-w-2xl mx-auto text-gray-600'>
                Take advantage of our limited-time offers and make your stay even more memorable with special discounts and packages.
            </p>

            <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>
                {offers.map((offer, index) => (
                    <div key={index} className='rounded-lg overflow-hidden shadow-lg'>
                        <img src={offer.image} alt={offer.title} className='w-full h-48 object-cover'/>
                        <div className='p-4'>
                            <h3 className='text-lg font-semibold text-[#e89755]'>{offer.title}</h3>
                            <p className='text-sm mb-2'>{offer.description}</p>
                            <span className='text-gray-500 text-xl'>Volid until {offer.expiryDate}</span>
                            <div className='flex justify-between items-center mt-2'>
                                <span className='font-bold'>Save {offer.priceOff}% today</span>
                                <button className='bg-[#e89755] text-white font-bold border-[#e89755] px-6 py-1
            rounded-full mt-4 transition-all duration-300 
            hover:bg-[#c47331] cursor-pointer'>View offer</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Offers