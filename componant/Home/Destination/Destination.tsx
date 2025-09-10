import SectionHeader from '@/componant/Helper/SectionHeader'
import React from 'react'
import DestinationSlider from './DestinationSlider'

function Destination() {
  return (
    <div className='pt-20 pb-20 bg-gray-100' >
        <SectionHeader heading="Exploring Popular Destination"/>
       <div>
        <DestinationSlider/>
       </div>
    </div>
  )
}

export default Destination