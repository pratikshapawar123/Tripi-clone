import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaTwitter, FaWhatsapp } from 'react-icons/fa'

function Footer() {
  return (
    <>
    <div className='pt-16 pb-16'>
       <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 items-center">

            {/*1st part*/}
            <div className='space-y-5'>
                <h1 className='text-lg  font-bold'>Company</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    About us
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Careers
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Blogs
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Gift Cards
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Magzines
                </p>
            </div>
            {/*2nd part*/}
            <div className='space-y-5'>
                <h1 className='text-lg  font-bold'>Support</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Contact
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Leggi Notice
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Privacy Policy
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Team  and Conditions
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Sitemap
                </p>
            </div>
            {/*3rd part*/}
            <div className='space-y-5'>
                <h1 className='text-lg  font-bold'>Other Services</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Car hire
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Activity Findev
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Tour List
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Flight Finder
                </p>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Travel Agents
                </p>
            </div>
            {/*4th part*/}
            <div className='space-y-5'>
                <h1 className='text-lg  font-bold'>Contact Us</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-5m hover:text-blue-950'>
                    Our Mobile Number
                </p>
                <h1 className='font-bold cursor-pointer text-blue-950 mt-1 hover:text-blue-950'>
                    +012 45667 5643
                </h1>
                <p className='text-gray-800 font-medium cursor-pointer text-gray-600 text-5m hover:text-blue-950'>
                    Our Email Address
                </p>
                <h1 className=' font-bold cursor-pointer text-blue-950 mt-1 hover:text-blue-950'>
                    example@gmail.com
                </h1>
                
            </div>


        </div>
         {/*bottom section*/}
     <div className='mt-8 w-[80%] mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm'>
     <p className='text-center md:text-left'>
         Copyright 0 2024webdev,All rights reversed
     </p>
     <div className='flex items-center space-x-4 mt-4 md:mt-0'>
         <span>Social :</span>
         <Link href="#" className='text-gray-500 hover:text-gray-800'>
         <FaFacebook/>
         </Link>
         <Link href="#" className='text-gray-500 hover:text-gray-800'>
         <FaTwitter/>
         </Link>
         <Link href="#" className='text-gray-500 hover:text-gray-800'>
         <FaWhatsapp/>
         </Link>
         </div> 
 </div>
       
    </div>
    
 </>
    

  )
}

export default Footer