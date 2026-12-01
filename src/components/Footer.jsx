import React from 'react'
import {Link} from 'react-router-dom'
import {FiWatch,FiMail,FiMapPin} from 'react-icons/fi'
import {FaInstagram,FaFacebook} from 'react-icons/fa'

function Footer() {
  return (
    <>
      <footer className='black-bg footer-section px-4 px-md-5 pt-5'>
        <div className='row g-5'>
          <div className='col-12 col-sm-6 col-lg-3'>
            <FiWatch size={35} className='gold-text'/>
            <h2 className='gold-text mt-3'>WATCHSTORE</h2>
            <p className='footer-logo-text silver-text'>THE ART OF TIME</p>
            <p className='silver-text footer-description'>
              Discover exceptional timepieces that celebrate elegance, precision and timeless craftsmanship.
            </p>
            <div className='d-flex gap-4 mt-4 gold-text'>
              <FaInstagram size={22}/>
              <FaFacebook size={22}/>
              <FiMail size={22}/>
            </div>
          </div>
          <div className='col-12 col-sm-6 col-lg-3'>
            <h5 className='gold-text mb-4'>Quick Links</h5>
            <div className='footer-links d-flex flex-column gap-3'>
              <Link to='/'>Home</Link>
              <Link to='/products'>Explore Watches</Link>
              <Link to='/wishlist'>Wishlist</Link>
              <Link to='/cart'>Shopping Cart</Link>
              <Link to='/about'>About Us</Link>
            </div>
          </div>
          <div className='col-12 col-sm-6 col-lg-3'>
            <h5 className='gold-text mb-4'>Collections</h5>
            <div className='footer-links d-flex flex-column gap-3'>
              <Link to='/products?category=men'>Men's Watches</Link>
              <Link to='/products?category=women'>Women's Watches</Link>
              <Link to='/products?category=luxury'>Luxury Watches</Link>
              <Link to='/products?category=automatic'>Automatic</Link>
              <Link to='/products?category=chronograph'>Chronograph</Link>
              <Link to='/products?category=smart'>Smart Watches</Link>
            </div>
          </div>
          <div className='col-12 col-sm-6 col-lg-3'>
            <h5 className='gold-text mb-4'>Contact Us</h5>
            <p className='silver-text footer-description'>
              <FiMail className='gold-text me-2'/>hello@watchstore.com
            </p>
            <p className='silver-text footer-description'>
              <FiMapPin className='gold-text me-2'/>Kerala, India
            </p>
            <p className='gold-text fst-italic mt-4'>
              Every second tells a story.
            </p>
          </div>
        </div>
        <div className='footer-bottom text-center silver-text mt-5 py-4'>
          © 2026 WatchStore. All Rights Reserved.
        </div>
      </footer>
    </>
  )
}

export default Footer