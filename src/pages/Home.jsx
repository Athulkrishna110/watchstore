import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import TrendingProducts from '../components/TrendingProducts'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Header/>
      <Hero/>
      <Categories/>
      <TrendingProducts/>
      <Footer/>
    </>
  )
}

export default Home