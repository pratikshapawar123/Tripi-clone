import React from 'react'
import DestinationSlider from '../Home/Destination/DestinationSlider';

type Props={
   heading:string;
}



function SectionHeader({heading}:Props) {
  return (
    <div className='w-[80%] mx-auto'>
        <h1 className='text-xl sm:text-3xl text-blue-950 font-bold'>
            {heading}
        </h1>
            <p className='mt-2 text-gray-700 sm:text-base font-medium'>
                Loreum ipsum dolor sit amet consectector
            </p>
           
    
    </div>
  )
}

export default SectionHeader