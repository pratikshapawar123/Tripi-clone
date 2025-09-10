import { HotelsData } from '@/componant/Data/data'
import SectionHeader from '@/componant/Helper/SectionHeader'
import React from 'react'
import HOtelCard from './HOtelCard'

function Hotel() {
  return (
    <div className='pt-20 pb-20'>
     <SectionHeader heading='Recommened Hotels'/>
     <div className='w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2  lg-grid-cols-3  xl:grid-cols-4 gap-8 items-center mt-16'>
        {/*hotels card*/}
       {
        HotelsData.map((data)=>{
           return(
            <div key={data.id}>
                <HOtelCard hotel={data}/>
                </div>
           );
        }
    )
       }
     </div>
    </div>
  )
}

export default Hotel