import React from 'react'
import Header from '../components/header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopUniversities from '../components/TopUniversities'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div>
      <Header/>
      <SpecialityMenu/>
      <TopUniversities/>
      <Banner/>
    </div>
  )
}

export default Home