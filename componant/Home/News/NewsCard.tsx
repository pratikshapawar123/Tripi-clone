
import Image from 'next/image'
import React from 'react'


type Props={
    image:string,
    date:string,
    title:string
}

function NewsCard({date,title,image}:Props) {
  return (
    <div>
        {/*image*/}
        <div className='h-[300px]'>
        <Image
        src={image}
        width={400}
        height={500}
        alt={image}
        className=' object-cover rounded-lg'/>
    </div>
    {/*text container*/}
    <h1 className='mt-6 text-lg text-gray-950 font-semibold hover:text-blue-950 transition-all duration-200 cursor-pointer'>{title}</h1>
    <p  className='text-5m text-gray-600'>{date}</p>
    </div>
     
  
  )
}

export default NewsCard