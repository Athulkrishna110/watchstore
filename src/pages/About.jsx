import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiWatch,FiAward,FiHeart,FiArrowRight} from 'react-icons/fi'

function About() {
  return (
    <>
      <Header/>
      <section className='container-fluid black-bg py-5'>
        <div className='text-center py-4'>
          <FiWatch size={55} className='gold-text mb-4'/>
          <p className='section-subtitle gold-text'>
            THE ART OF TIME
          </p>
          <h1 className='ivory-text'>About WatchStore</h1>
          <p className='silver-text mt-3'>
            Where timeless elegance meets modern craftsmanship.
          </p>
        </div>
      </section>

      <section className='container-fluid charcoal-bg py-5 px-4 px-md-5'>
        <div className='row g-5 align-items-center'>
          <div className='col-md-6'>
            <img src="/heroimg.png" alt="Luxury timepiece" className='w-100 view-img'/>
          </div>
          <div className='col-md-6'>
            <p className='section-subtitle gold-text'>
              OUR STORY
            </p>
            <h1 className='ivory-text view-heading'>
              More Than Just Time
            </h1>
            <div className='hero-line my-4'></div>
            <p className='silver-text view-description'>
              At WatchStore, we believe that a watch is more than an accessory. It is a reflection of personality, style and individuality.
            </p>
            <p className='silver-text view-description'>
              Our collection brings together classic, luxury, automatic and modern smart watches to suit every occasion and lifestyle.
            </p>
            <p className='silver-text view-description'>
              Discover timepieces that celebrate precision, elegance and exceptional design.
            </p>
            <Link to='/products' className='btn gold-btn rounded-0 px-4 py-3 mt-3'>
              Explore Collection <FiArrowRight className='ms-2'/>
            </Link>
          </div>
        </div>
      </section>

      <section className='container-fluid black-bg py-5 px-4 px-md-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle gold-text'>
            THE WATCHSTORE EXPERIENCE
          </p>
          <h1 className='ivory-text'>Why Choose Us?</h1>
        </div>
        <div className='row g-4'>
          <div className='col-md-4'>
            <div className='cart-card h-100 text-center p-5'>
              <FiAward size={45} className='gold-text mb-4'/>
              <h4 className='ivory-text'>Premium Quality</h4>
              <p className='silver-text view-description mt-3'>
                Timepieces inspired by exceptional craftsmanship and elegant design.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='cart-card h-100 text-center p-5'>
              <FiWatch size={45} className='gold-text mb-4'/>
              <h4 className='ivory-text'>Exclusive Collections</h4>
              <p className='silver-text view-description mt-3'>
                Explore a diverse collection of watches for every personality and occasion.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='cart-card h-100 text-center p-5'>
              <FiHeart size={45} className='gold-text mb-4'/>
              <h4 className='ivory-text'>Customer First</h4>
              <p className='silver-text view-description mt-3'>
                A simple and enjoyable shopping experience designed around you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='charcoal-bg text-center py-5 px-4'>
        <FiWatch size={40} className='gold-text mb-4'/>
        <h1 className='gold-text fst-italic'>
          Every Second Tells a Story.
        </h1>
        <p className='silver-text my-4'>
          Find the timepiece that tells yours.
        </p>
        <Link to='/products' className='btn outline-gold-btn rounded-0 px-4 py-3'>
          EXPLORE COLLECTION <FiArrowRight className='ms-2'/>
        </Link>
      </section>
      <Footer/>
    </>
  )
}

export default About