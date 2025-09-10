import SectionHeader from '@/componant/Helper/SectionHeader'
import React from 'react'
import NewsCard from './NewsCard'

function News() {
  return (
    <div  className='pt-16 pb-16'>
        {/*heading section*/}
        <SectionHeader  heading="Exiciting Travel News For You"/>
        <div className='w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 items-center   mt-20'>
            <div>
                <NewsCard image="/image/news1.jpeg" title="Top 10 place to visit in australia" date="15 september 2024" />

            </div>
            <div>
                <NewsCard image="/image/news2.jpeg" title="Top 10 place to visit in pakistan" date="10 may 2024" />

            </div>
            <div>
                <NewsCard image="/image/news3.jpeg" title="Top 10 place to visit in Afrika" date="8 july 2024" />

            </div>
            <div>
                <NewsCard image="/image/news4.jpg" title="Top 10 place to visit in Zealand" date="5 novhember 2024" />

            </div>
        </div>
     </div>
  )
}

export default News