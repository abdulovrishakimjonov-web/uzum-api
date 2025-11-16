import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../header'
import About from '../../pages/about'
import Hero from '../header/Hero'
import Footer from '../header/Footer'

const MainLeyout = () => {
  return (
    <>

    <Header/>
    <Hero/>
    <Footer/>
    <Outlet/>

    </>
  )
}

export default MainLeyout