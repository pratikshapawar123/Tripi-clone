import SectionHeader from '@/componant/Helper/SectionHeader'
import React from 'react'
import WhyChooseCard from './WhyChooseCard'

function WhyChoose() {
  return (
    <div className='pt-16 pb-24'>
        {/*sectionHeading*/}
   <SectionHeader heading="Why Choose Us"/>
   <div className='grid w-[80%] mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 items-center mt-20'>
    {/*why choose card*/}
    <div>
      <WhyChooseCard image="/image/c1.webp" title="Best Price Guarantee"/>
    </div>
    <div>
      <WhyChooseCard image="/image/c2.png" title="Easy & Quick Booking"/>
    </div>
    <div>
      <WhyChooseCard image="/image/c3.png"  title="Customer Care"/>
    </div>
   </div>
    </div>
  )
}

export default WhyChoose