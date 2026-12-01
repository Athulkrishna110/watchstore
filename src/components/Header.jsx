import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FiSearch,FiHeart,FiShoppingCart,FiWatch} from 'react-icons/fi'
import {getAllWishlistApi,getAllCartApi} from '../service/apiService'

function Header() {
  const [wishlistCount,setWishlistCount]=useState(0)
  const [cartCount,setCartCount]=useState(0)

  useEffect(()=>{
    getWishlistCount()
    getCartCount()
  },[])

  const getWishlistCount=async()=>{
    try{
      const response=await getAllWishlistApi()
      if(response.status===200){
        setWishlistCount(response.data.length)
      }
    }catch(error){
      console.log(error);
    }
  }

  const getCartCount=async()=>{
    try{
      const response=await getAllCartApi()
      if(response.status===200){
        setCartCount(response.data.reduce((total,item)=>total+item.quantity,0))
      }
    }catch(error){
      console.log(error);
    }
  }

  return (
    <>
      <div className='gold-bg text-dark text-center py-2 announcement'>
        TIMELESS ELEGANCE. EXCEPTIONAL CRAFTSMANSHIP.
      </div>
      <header className='black-bg'>
        <div className='d-flex justify-content-between align-items-center px-3 px-md-5 py-4'>
          <Link to='/products' className='gold-text'>
            <FiSearch size={23}/>
          </Link>
          <Link to='/' className='text-center gold-text'>
            <FiWatch size={30}/>
            <h1 className='logo-heading mt-2 mb-0'>WATCHSTORE</h1>
            <p className='logo-text silver-text mt-2 mb-0'>THE ART OF TIME</p>
          </Link>
          <div className='d-flex align-items-center gap-4'>
            <Link to='/wishlist' className='gold-text position-relative'>
              <FiHeart size={23}/>
              <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill gold-bg text-dark'>
                {wishlistCount}
              </span>
            </Link>
            <Link to='/cart' className='gold-text position-relative'>
              <FiShoppingCart size={23}/>
              <span className='position-absolute top-0 start-100 translate-middle badge rounded-pill gold-bg text-dark'>
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
        <nav className='d-flex flex-wrap justify-content-center align-items-center gap-3 gap-md-5 py-3 header-nav'>
          <Link to='/'>HOME</Link>
          <Link to='/products?category=men'>MEN</Link>
          <Link to='/products?category=women'>WOMEN</Link>
          <Link to='/products?category=luxury'>LUXURY</Link>
          <Link to='/products?category=automatic'>AUTOMATIC</Link>
          <Link to='/products'>EXPLORE ALL</Link>
          <Link to='/about'>ABOUT US</Link>
        </nav>
      </header>
    </>
  )
}

export default Header