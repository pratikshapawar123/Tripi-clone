"use client";
import { destinationsData } from '@/componant/Data/data';
import React from 'react';
import Image from "next/image";

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1324 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 1324, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 764 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
  },
};


function DestinationSlider() {
  return (
    <>
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={5000}
        keyBoardControl={true}
        itemClass="px-3"
        containerClass="-mx-3"
      >
        {destinationsData.map((data) => (
          <div key={data.id} className='m-3' >
            <div className='relative h-[400px]'>
              <div className='absolute inset-0 bg-black opacity-30 rounded-lg'> </div>
                <Image
                  src={data.image}
                  alt={data.country}
                  width={500}
                  height={500}
                  className="rounded-lg object-cover h-full w-full "
                />
              </div>
              {/*text content*/}
              <h1 className='text-lg font-semibold  text-black mt-4'>{data.country}</h1>
               <p className='text-sm text-gray-600'>{data.travelars}</p>
          </div>
        ))}
      </Carousel>
    </>
  )
}

export default DestinationSlider
