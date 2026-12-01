import React,{useState,useEffect} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {Link,useSearchParams} from 'react-router-dom'
import {FiSearch,FiArrowRight,FiChevronLeft,FiChevronRight} from 'react-icons/fi'
import {getAllProductApi} from '../service/apiService'

function Products() {
  const [allProducts,setAllProducts]=useState([])
  const [searchKey,setSearchKey]=useState("")
  const [searchParams,setSearchParams]=useSearchParams()
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)
  const [currentpage,setCurrentpage]=useState(1)
  const category=searchParams.get("category")||"all"

  useEffect(()=>{
    getAllProducts()
  },[])

  useEffect(()=>{
    setCurrentpage(1)
  },[searchKey,category])

  const getAllProducts=async()=>{
    try{
      const response=await getAllProductApi()
      if(response.status===200){
        setAllProducts(response.data)
      }
    }catch(error){
      console.log(error);
      setError(true)
    }finally{
      setLoading(false)
    }
  }

  const filteredProducts=allProducts.filter(item=>
    (category==="all"||item.category===category)&&
    (item.name.toLowerCase().includes(searchKey.toLowerCase())||
    item.brand.toLowerCase().includes(searchKey.toLowerCase()))
  )

  const productPerpage=4
  const totalpages=Math.ceil(filteredProducts.length/productPerpage)
  const currentpageLastIndex=currentpage*productPerpage
  const currentpageFirstIndex=currentpageLastIndex-productPerpage

  const visibleProductArray=filteredProducts.slice(
    currentpageFirstIndex,currentpageLastIndex
  )

  const navigateNextpage=()=>{
    if(currentpage<totalpages){
      setCurrentpage(currentpage+1)
    }
  }

  const navigatePrepage=()=>{
    if(currentpage>1){
      setCurrentpage(currentpage-1)
    }
  }

  return (
    <>
      <Header/>
      <div className='container-fluid black-bg py-5 px-4 px-md-5' style={{minHeight:'60vh'}}>
        <div className='text-center mb-5'>
          <p className='section-subtitle gold-text'>
            DISCOVER EXCEPTIONAL TIMEPIECES
          </p>
          <h1 className='ivory-text'>Explore Watches</h1>
          <p className='silver-text mt-3'>
            Find the perfect timepiece for every occasion.
          </p>
        </div>
        <div className='row g-3 mb-5'>
          <div className='col-md-8'>
            <div className='input-group'>
              <span className='input-group-text charcoal-bg gold-text gold-border rounded-0'>
                <FiSearch size={20}/>
              </span>
              <input type="text" placeholder="Search by watch name or brand" className='form-control dark-input rounded-0 py-3' value={searchKey} onChange={e=>setSearchKey(e.target.value)}/>
            </div>
          </div>
          <div className='col-md-4'>
            <select className='form-select dark-input rounded-0 py-3' value={category} onChange={e=>setSearchParams({category:e.target.value})}>
              <option value="all">All Categories</option>
              <option value="men">Men's Watches</option>
              <option value="women">Women's Watches</option>
              <option value="luxury">Luxury Watches</option>
              <option value="automatic">Automatic Watches</option>
              <option value="chronograph">Chronograph Watches</option>
              <option value="smart">Smart Watches</option>
            </select>
          </div>
        </div>
        {
          !loading&&!error&&filteredProducts.length>0&&
          <p className='silver-text small mb-4'>
            Showing {currentpageFirstIndex+1}-{Math.min(currentpageLastIndex,filteredProducts.length)} of {filteredProducts.length} products
          </p>
        }
        <div className='row g-4'>
          {
            loading?
            <h4 className='gold-text text-center py-5'>Loading Watches...</h4>:
            error?
            <h4 className='gold-text text-center py-5'>Unable to load watches</h4>:
            filteredProducts.length>0?
            visibleProductArray.map(item=>(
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
                    <Link to={`/product/${item.id}`} className='btn outline-gold-btn rounded-0 w-100 mt-auto'>
                      View Details <FiArrowRight className='ms-2'/>
                    </Link>
                  </div>
                </div>
              </div>
            )):
            <div className='text-center py-5'>
              <FiSearch size={50} className='gold-text mb-4'/>
              <h3 className='ivory-text'>No Products Found</h3>
              <p className='silver-text'>
                Try searching with another name or category.
              </p>
              <button className='btn gold-btn rounded-0 px-4' onClick={()=>{
                setSearchKey("")
                setSearchParams({category:"all"})
                setCurrentpage(1)
              }}>
                View All Watches
              </button>
            </div>
          }
        </div>
        {
          !loading&&!error&&totalpages>1&&
          <div className='d-flex justify-content-center align-items-center gap-3 mt-5'>
            <button className='btn outline-gold-btn rounded-0' onClick={navigatePrepage} disabled={currentpage===1}>
              <FiChevronLeft/> Previous
            </button>
            <span className='gold-text'>
              {currentpage} / {totalpages}
            </span>
            <button className='btn outline-gold-btn rounded-0' onClick={navigateNextpage} disabled={currentpage===totalpages}>
              Next <FiChevronRight/>
            </button>
          </div>
        }
      </div>
      <Footer/>
    </>
  )
}

export default Products