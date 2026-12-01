import React,{useState,useEffect} from 'react'
import './App.css'
import {Route,Routes} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Preloader from './components/Preloader'
import Home from './pages/Home'
import Products from './pages/Products'
import View from './pages/View'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import About from './pages/About'
import Pnf from './pages/Pnf'

function App() {
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
    const timer=setTimeout(()=>{
      setLoading(false)
    },3000)
    return ()=>clearTimeout(timer)
  },[])
  return (
    <>
      <Routes>
        <Route path='/' element={loading?<Preloader/>:<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/product/:id' element={<View/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <ToastContainer position='top-center' autoClose={2000} theme='dark'/>
    </>
  )
}

export default App