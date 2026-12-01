import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiWatch,FiHome,FiArrowRight} from 'react-icons/fi'

function Pnf() {
  return (
    <>
      <Header/>
      <div className='container-fluid black-bg d-flex flex-column justify-content-center align-items-center text-center py-5 px-4' style={{minHeight:'70vh'}}>
        <FiWatch size={65} className='gold-text mb-3'/>
        <h1 className='gold-text' style={{fontSize:'clamp(100px,15vw,180px)'}}>
          404
        </h1>
        <p className='section-subtitle gold-text'>
          LOST IN TIME
        </p>
        <h2 className='ivory-text mb-4'>
          Page Not Found
        </h2>
        <p className='silver-text view-description'>
          The page you are looking for may have been moved, deleted or never existed.
        </p>
        <div className='d-flex flex-wrap justify-content-center gap-3 mt-4'>
          <Link to='/' className='btn gold-btn rounded-0 px-4 py-3'>
            <FiHome className='me-2'/> Back to Home
          </Link>
          <Link to='/products' className='btn outline-gold-btn rounded-0 px-4 py-3'>
            Explore Watches <FiArrowRight className='ms-2'/>
          </Link>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Pnf