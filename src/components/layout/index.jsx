import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../header'
import About from '../../pages/about'
import Hero from '../header/Hero'

const MainLeyout = () => {
  return (
    <>

    <Header/>
    <Hero/>

    <Outlet/>

    </>
  )
}

export default MainLeyout