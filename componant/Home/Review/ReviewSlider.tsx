
"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import "swiper/css/effect-cards";
import { EffectCards, EffectFade } from 'swiper/modules';
import { reviewDat } from '@/componant/Data/data';
import { FaStar } from 'react-icons/fa';
import Image from 'next/image';

function ReviewSlider() {
  return (
    <div>
      <Swiper
      effect={'cards'}
      grabCursor={true}
      modules={[EffectCards]}
      className='md:w-[450px] md:h-[350px] w-[90%] h-[300px]'
      >
        {
          reviewDat .map((data)=>{
            return(
              <SwiperSlide key={data.id} className='bg-white rounded-3xl'>
                <div className='w-[80%] mx-auto mt-16'>
                  <p className='text-xs sm:text-sm md:text-base text-gray-950  font-semibold '>
                    {data.review}
                  </p>
                  <div className='flex items-center mt-4'>
                    <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600"/>
                    <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600"/>
                    <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600"/>
                    <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600"/>
                    <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600"/>
                  </div>
                  {/*user profile*/}
                  <div className='mt-10'>
                    <div className='flex items-center space-x-4'>
                      <Image
                      src={data.image}
                      height={60}
                      width={60}
                      alt="image"
                      className='rounded-full'/>
                    </div>
                    <p className='text-sm sm:text-lg text-black font-semibold'>{data.name}</p>
                    <p className='text-sm sm:text-lg text-gray-800 text-xs sm:text-base'>
                      Web Devloper
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            )
          })
        }
      </Swiper>
    </div>
  )
}

export default ReviewSlider