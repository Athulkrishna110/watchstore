import React from 'react'
import {Link} from 'react-router-dom'

function Categories() {
  const categories=[
    {
      name:"Men's Watches",
      category:"men",
      image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d"
    },
    {
      name:"Women's Watches",
      category:"women",
      image:"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3"
    },
    {
      name:"Luxury Watches",
      category:"luxury",
      image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49"
    },
    {
      name:"Automatic",
      category:"automatic",
      image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314"
    },
    {
      name:"Chronograph",
      category:"chronograph",
      image:"https://images.unsplash.com/photo-1548171915-e79a380a2a4b"
    },
    {
      name:"Smart Watches",
      category:"smart",
      image:"https://images.unsplash.com/photo-1434494878577-86c23bcb06b9"
    }
  ]
  return (
    <>
      <section className='container-fluid black-bg py-5 px-4 px-md-5'>
        <div className='text-center mb-5'>
          <p className='section-subtitle gold-text'>DISCOVER YOUR SIGNATURE STYLE</p>
          <h1 className='ivory-text'>Explore by Category</h1>
          <p className='silver-text mt-3'>A timepiece for every personality.</p>
        </div>
        <div className='row g-4'>
          {
            categories.map(item=>(
              <div key={item.category} className='col-6 col-md-4 col-lg-2 text-center'>
                <Link to={`/products?category=${item.category}`}>
                  <div className='category-img-box'>
                    <img src={item.image} alt={item.name} className='category-img'/>
                  </div>
                  <h5 className='gold-text category-name mt-3'>{item.name}</h5>
                </Link>
              </div>
            ))
          }
        </div>
      </section>
    </>
  )
}

export default Categories