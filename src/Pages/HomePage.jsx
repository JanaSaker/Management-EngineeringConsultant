import React from 'react'
import HeaderCarousel from '../Components/HeaderCarousel'
import OurProjects from '../Components/OurProjects'
import OurServices from '../Components/OurServices'
import ChooseUs from '../Components/ChooseUs'
import Feature from '../Components/Feature'

function HomePage() {
  return (
    <div>
    <HeaderCarousel/>
    <Feature/>
    <OurProjects/>
    <OurServices/>
    
   
    </div>
  )
}

export default HomePage