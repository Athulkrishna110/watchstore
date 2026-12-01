import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link,useParams} from 'react-router-dom'
import {FiArrowLeft,FiHeart,FiShoppingCart,FiShield,FiTruck,FiAward} from 'react-icons/fi'
import {viewProductApi,getAllWishlistApi,saveWishlistApi,getAllCartApi,addCartApi,updateCartApi} from '../service/apiService'
import {toast} from 'react-toastify'

function View() {
  const {id}=useParams()
  const [product,setProduct]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState("")
  const [saving,setSaving]=useState(false)
  const [adding,setAdding]=useState(false)

  useEffect(()=>{
    getProduct()
  },[id])

  const getProduct=async()=>{
    setLoading(true)
    setError("")
    setProduct(null)
    try{
      const response=await viewProductApi(id)
      if(response.status===200){
        setProduct(response.data)
      }
    }catch(error){
      console.log(error);
      if(error.response?.status===404){
        setError("Watch Not Found")
      }else{
        setError("Unable to load watch details")
      }
    }finally{
      setLoading(false)
    }
  }

  const addToWishlist=async()=>{
    setSaving(true)
    try{
      const response=await getAllWishlistApi()
      const existingProduct=response.data.find(item=>item.id===product.id)
      if(existingProduct){
        toast.warning("Watch already exists in wishlist")
      }else{
        const result=await saveWishlistApi(product)
        if(result.status===201){
          toast.success("Watch added to wishlist")
        }
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to add watch to wishlist")
    }finally{
      setSaving(false)
    }
  }

  const addToCart=async()=>{
    setAdding(true)
    try{
      const response=await getAllCartApi()
      const existingProduct=response.data.find(item=>item.id===product.id)
      if(existingProduct){
        const result=await updateCartApi(existingProduct.id,{
          ...existingProduct,
          quantity:existingProduct.quantity+1
        })
        if(result.status===200){
          toast.success("Cart quantity updated")
        }
      }else{
        const result=await addCartApi({
          ...product,
          quantity:1
        })
        if(result.status===201){
          toast.success("Watch added to cart")
        }
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to add watch to cart")
    }finally{
      setAdding(false)
    }
  }

  return (
    <>
      <Header/>
      <div className='container py-5' style={{minHeight:'60vh'}}>
        <Link to='/products' className='gold-text d-inline-flex align-items-center gap-2 mb-5'>
          <FiArrowLeft/> Back to Collection
        </Link>
        {
          loading?
          <h3 className='gold-text text-center py-5'>Loading Watch...</h3>:
          error?
          <div className='text-center py-5'>
            <h2 className='gold-text'>{error}</h2>
            <Link to='/products' className='btn gold-btn rounded-0 mt-4'>
              Explore Watches
            </Link>
          </div>:
          product&&
          <>
            <div className='row g-5 align-items-center'>
              <div className='col-md-6'>
                <img src={product.image} alt={product.name} className='w-100 view-img'/>
              </div>
              <div className='col-md-6'>
                <p className='gold-text product-brand text-uppercase'>
                  {product.brand}
                </p>
                <h1 className='ivory-text view-heading'>
                  {product.name}
                </h1>
                <p className='gold-text my-3'>
                  ★ {product.rating} / 5
                </p>
                <h2 className='gold-text my-4'>
                  ₹{product.price.toLocaleString("en-IN")}
                </h2>
                <div className='view-divider my-4'></div>
                <p className='silver-text view-description'>
                  {product.description}
                </p>
                <p className='silver-text my-4'>
                  Category:
                  <span className='gold-text text-capitalize ms-2'>
                    {product.category}
                  </span>
                </p>
                <div className='d-flex flex-column gap-3 mt-4'>
                  <button className='btn gold-btn rounded-0 py-3' onClick={addToCart} disabled={adding}>
                    <FiShoppingCart className='me-2'/> {adding?"ADDING...":"ADD TO CART"}
                  </button>
                  <button className='btn outline-gold-btn rounded-0 py-3' onClick={addToWishlist} disabled={saving}>
                    <FiHeart className='me-2'/> {saving?"SAVING...":"ADD TO WISHLIST"}
                  </button>
                </div>
              </div>
            </div>
            <div className='view-divider my-5'></div>
            <div className='row g-4 text-center'>
              <div className='col-md-4'>
                <FiShield size={35} className='gold-text'/>
                <h5 className='ivory-text mt-3'>Authentic Timepieces</h5>
                <p className='silver-text small'>Carefully selected watches</p>
              </div>
              <div className='col-md-4'>
                <FiTruck size={35} className='gold-text'/>
                <h5 className='ivory-text mt-3'>Secure Delivery</h5>
                <p className='silver-text small'>Delivered with care</p>
              </div>
              <div className='col-md-4'>
                <FiAward size={35} className='gold-text'/>
                <h5 className='ivory-text mt-3'>Premium Quality</h5>
                <p className='silver-text small'>Exceptional craftsmanship</p>
              </div>
            </div>
          </>
        }
      </div>
      <Footer/>
    </>
  )
}

export default View