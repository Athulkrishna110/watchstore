import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiHeart,FiTrash2,FiShoppingCart} from 'react-icons/fi'
import {getAllWishlistApi,deleteWishlistApi,getAllCartApi,addCartApi,updateCartApi} from '../service/apiService'
import {toast} from 'react-toastify'

function Wishlist() {
  const [allWishlist,setAllWishlist]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)
  const [updating,setUpdating]=useState(false)

  useEffect(()=>{
    getAllWishlist()
  },[])

  const getAllWishlist=async()=>{
    setError(false)
    try{
      const response=await getAllWishlistApi()
      if(response.status===200){
        setAllWishlist(response.data)
      }
    }catch(error){
      console.log(error);
      setError(true)
    }finally{
      setLoading(false)
    }
  }

  const removeWishlist=async(id)=>{
    setUpdating(true)
    try{
      const response=await deleteWishlistApi(id)
      if(response.status===200){
        toast.success("Watch removed from wishlist")
        await getAllWishlist()
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to remove watch")
    }finally{
      setUpdating(false)
    }
  }

  const moveToCart=async(product)=>{
    setUpdating(true)
    let cartUpdated=false
    try{
      const response=await getAllCartApi()
      const existingProduct=response.data.find(item=>item.id===product.id)

      if(existingProduct){
        const result=await updateCartApi(existingProduct.id,{
          ...existingProduct,
          quantity:existingProduct.quantity+1
        })
        cartUpdated=result.status===200
      }else{
        const result=await addCartApi({
          ...product,
          quantity:1
        })
        cartUpdated=result.status===201
      }

      if(cartUpdated){
        const result=await deleteWishlistApi(product.id)
        if(result.status===200){
          toast.success("Watch moved to cart")
          await getAllWishlist()
        }
      }else{
        toast.error("Unable to add watch to cart")
      }
    }catch(error){
      console.log(error);
      if(cartUpdated){
        toast.warning("Added to cart but unable to remove from wishlist")
      }else{
        toast.error("Unable to move watch to cart")
      }
    }finally{
      setUpdating(false)
    }
  }

  return (
    <>
      <Header/>
      <div className='container-fluid black-bg py-5 px-4 px-md-5' style={{minHeight:'60vh'}}>
        <div className='text-center mb-5'>
          <FiHeart size={40} className='gold-text mb-3'/>
          <p className='section-subtitle gold-text'>
            YOUR PERSONAL COLLECTION
          </p>
          <h1 className='ivory-text'>My Wishlist</h1>
          <p className='silver-text mt-3'>
            Save the timepieces you love.
          </p>
        </div>
        {
          !loading&&!error&&allWishlist.length>0&&
          <p className='silver-text small mb-4'>
            {allWishlist.length} saved watches
          </p>
        }
        <div className='row g-4'>
          {
            loading?
            <h4 className='gold-text text-center py-5'>
              Loading Wishlist...
            </h4>:
            error?
            <h4 className='gold-text text-center py-5'>
              Unable to load wishlist
            </h4>:
            allWishlist.length>0?
            allWishlist.map(item=>(
              <div key={item.id} className='col-12 col-sm-6 col-lg-3'>
                <div className='card product-card rounded-0 h-100'>
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} className='card-img-top trending-img rounded-0'/>
                  </Link>
                  <div className='card-body p-4 d-flex flex-column'>
                    <p className='gold-text product-brand text-uppercase'>
                      {item.brand}
                    </p>
                    <h5 className='ivory-text'>{item.name}</h5>
                    <p className='gold-text'>★ {item.rating}</p>
                    <h5 className='ivory-text mb-4'>
                      ₹{item.price.toLocaleString("en-IN")}
                    </h5>
                    <button className='btn gold-btn rounded-0 w-100 mt-auto mb-3' onClick={()=>moveToCart(item)} disabled={updating}>
                      <FiShoppingCart className='me-2'/> Move to Cart
                    </button>
                    <button className='btn outline-gold-btn rounded-0 w-100' onClick={()=>removeWishlist(item.id)} disabled={updating}>
                      <FiTrash2 className='me-2'/> Remove
                    </button>
                  </div>
                </div>
              </div>
            )):
            <div className='text-center py-5'>
              <FiHeart size={70} className='gold-text mb-4'/>
              <h2 className='ivory-text'>Your Wishlist is Empty</h2>
              <p className='silver-text my-4'>
                Discover beautiful timepieces and save your favourites here.
              </p>
              <Link to='/products' className='btn gold-btn rounded-0 px-4 py-3'>
                Explore Watches
              </Link>
            </div>
          }
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Wishlist