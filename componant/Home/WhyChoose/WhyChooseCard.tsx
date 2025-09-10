import Image from 'next/image';
import React from 'react'
 type Props={
  image:string;
  title:string;
 }
function WhyChooseCard({image,title}:Props) {
  return (
    <div>
      {/*image*/}
      <Image
      src={image}
      alt="image"
      height={90}
      width={90}
       className='mx-auto'/>
       {/*content*/}

       <h1 className='mt-6 text-center text-gray-900 font-medium text-lg'>{title}</h1>
       <p className='mt-2 text-center text-x5 font-medium text-gray-700'>Loreum ipsum dolar sit amet consectetur adipisicing elit. Lorem ipsum dolar sit amet.</p>
    </div>
  )
}

export default WhyChooseCard