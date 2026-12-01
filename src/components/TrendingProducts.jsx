import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowRight} from 'react-icons/fi'
import {getAllProductApi} from '../service/apiService'

function TrendingProducts() {
  const [allProducts,setAllProducts]=useState([])
  useEffect(()=>{
    getAllProducts()
  },[])
  const getAllProducts=async()=>{
    try{
      const response=await getAllProductApi()
      if(response.status===200){
        setAllProducts(response.data)
      }
    }catch(error){
      console.log(error);
    }
  }
  return (
    <>
      <section className='container-fluid charcoal-bg py-5 px-4 px-md-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle gold-text'>THE TIMEPIECE EDIT</p>
          <h1 className='ivory-text'>Trending Now</h1>
          <p className='silver-text mt-3'>Discover our exceptional collection of timepieces.</p>
        </div>
        <div className='row g-4'>
          {
            allProducts.slice(0,4).map(item=>(
              <div key={item.id} className='col-12 col-sm-6 col-lg-3'>
                <Link to={`/product/${item.id}`}>
                  <div className='card product-card rounded-0 h-100'>
                    <img src={item.image} alt={item.name} className='card-img-top rounded-0 trending-img'/>
                    <div className='card-body p-4'>
                      <p className='gold-text product-brand text-uppercase'>{item.brand}</p>
                      <h5 className='ivory-text'>{item.name}</h5>
                      <p className='gold-text'>★ {item.rating}</p>
                      <h5 className='ivory-text mb-0'>₹{item.price.toLocaleString("en-IN")}</h5>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          }
        </div>
        <div className='text-center mt-5'>
          <Link to='/products' className='outline-gold-btn d-inline-flex align-items-center gap-3 px-4 py-3 explore-btn'>
            EXPLORE ALL WATCHES <FiArrowRight size={18}/>
          </Link>
        </div>
      </section>
    </>
  )
}

export default TrendingProducts