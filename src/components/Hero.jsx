import React from 'react'
import {Link} from 'react-router-dom'
import {FiArrowRight} from 'react-icons/fi'

function Hero() {
  return (
    <>
      <section className='container-fluid charcoal-bg p-0'>
        <div className='row g-0'>
          <div className='col-md-6 d-flex flex-column justify-content-center align-items-start p-4 p-md-5'>
            <p className='hero-subtitle gold-text mb-4'>
              THE ART OF TIMEKEEPING
            </p>
            <h1 className='hero-heading ivory-text'>
              Timeless by Design.
              <br/>
              <span className='gold-text fst-italic'>
                Exceptional by Nature.
              </span>
            </h1>
            <div className='hero-line my-4'></div>
            <p className='hero-description silver-text mb-4'>
              Discover timepieces that define elegance, precision and individuality. Explore our exclusive collection of watches crafted for every moment.
            </p>
            <Link to='/products' className='gold-btn explore-btn d-flex align-items-center gap-3 px-4 py-3'>
              EXPLORE COLLECTION <FiArrowRight size={18}/>
            </Link>
          </div>
          <div className='col-md-6'>
            <img src="/heroimg.png" alt="Luxury wristwatch" className='w-100 hero-img'/>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero