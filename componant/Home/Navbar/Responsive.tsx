"use client";

import  { useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'

function Responsive() {
  const[showNav,setShowNav]=useState(false);
  const handNavshow=()=>setShowNav(true);
  const handleCloseNav=()=>setShowNav(false);
  return (
    <div>
        <Nav openNav={handNavshow}/>
        <MobileNav  showNav={showNav} closeNav={handleCloseNav}/>
    </div>

  )
}

export default Responsive