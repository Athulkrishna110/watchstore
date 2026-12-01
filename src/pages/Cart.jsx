import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link} from 'react-router-dom'
import {FiShoppingCart,FiTrash2,FiPlus,FiMinus,FiArrowLeft} from 'react-icons/fi'
import {getAllCartApi,updateCartApi,deleteCartApi} from '../service/apiService'
import {toast} from 'react-toastify'

function Cart() {
  const [allCart,setAllCart]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)
  const [updating,setUpdating]=useState(false)

  useEffect(()=>{
    getAllCart()
  },[])

  const getAllCart=async()=>{
    setError(false)
    try{
      const response=await getAllCartApi()
      if(response.status===200){
        setAllCart(response.data)
      }
    }catch(error){
      console.log(error);
      setError(true)
    }finally{
      setLoading(false)
    }
  }

  const increaseQuantity=async(item)=>{
    setUpdating(true)
    try{
      const response=await updateCartApi(item.id,{
        ...item,
        quantity:item.quantity+1
      })
      if(response.status===200){
        await getAllCart()
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to update quantity")
    }finally{
      setUpdating(false)
    }
  }

  const decreaseQuantity=async(item)=>{
    if(item.quantity>1){
      setUpdating(true)
      try{
        const response=await updateCartApi(item.id,{
          ...item,
          quantity:item.quantity-1
        })
        if(response.status===200){
          await getAllCart()
        }
      }catch(error){
        console.log(error);
        toast.error("Unable to update quantity")
      }finally{
        setUpdating(false)
      }
    }
  }

  const removeCart=async(id)=>{
    setUpdating(true)
    try{
      const response=await deleteCartApi(id)
      if(response.status===200){
        toast.success("Watch removed from cart")
        await getAllCart()
      }
    }catch(error){
      console.log(error);
      toast.error("Unable to remove watch")
    }finally{
      setUpdating(false)
    }
  }

  const totalItems=allCart.reduce((total,item)=>total+item.quantity,0)

  const totalPrice=allCart.reduce((total,item)=>total+item.price*item.quantity,0)

  return (
    <>
      <Header/>
      <div className='container-fluid black-bg py-5 px-4 px-md-5' style={{minHeight:'60vh'}}>
        <div className='text-center mb-5'>
          <FiShoppingCart size={40} className='gold-text mb-3'/>
          <p className='section-subtitle gold-text'>
            YOUR SELECTED TIMEPIECES
          </p>
          <h1 className='ivory-text'>Shopping Cart</h1>
          <p className='silver-text mt-3'>
            Your journey to timeless elegance.
          </p>
        </div>
        {
          loading?
          <h4 className='gold-text text-center py-5'>
            Loading Cart...
          </h4>:
          error?
          <h4 className='gold-text text-center py-5'>
            Unable to load cart
          </h4>:
          allCart.length>0?
          <div className='row g-4'>
            <div className='col-lg-8'>
              <p className='silver-text small mb-4'>
                {totalItems} items in your cart
              </p>
              {
                allCart.map(item=>(
                  <div key={item.id} className='cart-card p-3 mb-4'>
                    <div className='row g-3 align-items-center'>
                      <div className='col-4 col-md-3'>
                        <Link to={`/product/${item.id}`}>
                          <img src={item.image} alt={item.name} className='w-100 cart-img'/>
                        </Link>
                      </div>
                      <div className='col-8 col-md-5'>
                        <p className='gold-text product-brand text-uppercase'>
                          {item.brand}
                        </p>
                        <h5 className='ivory-text'>{item.name}</h5>
                        <p className='silver-text'>
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                        <div className='d-flex align-items-center gap-3'>
                          <button className='btn outline-gold-btn rounded-0' onClick={()=>decreaseQuantity(item)} disabled={item.quantity===1||updating}>
                            <FiMinus/>
                          </button>
                          <span className='ivory-text'>
                            {item.quantity}
                          </span>
                          <button className='btn outline-gold-btn rounded-0' onClick={()=>increaseQuantity(item)} disabled={updating}>
                            <FiPlus/>
                          </button>
                        </div>
                      </div>
                      <div className='col-12 col-md-4 text-md-end'>
                        <button className='btn gold-text mb-3' onClick={()=>removeCart(item.id)} disabled={updating}>
                          <FiTrash2 size={20}/>
                        </button>
                        <h5 className='gold-text'>
                          ₹{(item.price*item.quantity).toLocaleString("en-IN")}
                        </h5>
                      </div>
                    </div>
                  </div>
                ))
              }
              <Link to='/products' className='gold-text d-inline-flex align-items-center gap-2 mt-3'>
                <FiArrowLeft/> Continue Shopping
              </Link>
            </div>
            <div className='col-lg-4'>
              <div className='cart-summary p-4'>
                <h3 className='gold-text mb-4'>Order Summary</h3>
                <div className='d-flex justify-content-between mb-3'>
                  <span className='silver-text'>Total Items</span>
                  <span className='ivory-text'>{totalItems}</span>
                </div>
                <div className='d-flex justify-content-between mb-3'>
                  <span className='silver-text'>Subtotal</span>
                  <span className='ivory-text'>
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className='view-divider my-4'></div>
                <div className='d-flex flex-wrap justify-content-between gap-2 mb-4'>
                  <h5 className='ivory-text'>Total Amount</h5>
                  <h4 className='gold-text'>
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </h4>
                </div>
                <Link to='/products' className='btn gold-btn rounded-0 w-100 py-3'>
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>:
          <div className='text-center py-5'>
            <FiShoppingCart size={70} className='gold-text mb-4'/>
            <h2 className='ivory-text'>Your Cart is Empty</h2>
            <p className='silver-text my-4'>
              Explore our collection and find your perfect timepiece.
            </p>
            <Link to='/products' className='btn gold-btn rounded-0 px-4 py-3'>
              Explore Watches
            </Link>
          </div>
        }
      </div>
      <Footer/>
    </>
  )
}

export default Cart