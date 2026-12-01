import React from 'react'
import {FiWatch} from 'react-icons/fi'

function Preloader() {
  return (
    <>
      <div className='preloader black-bg position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center'>
        <FiWatch size={65} className='gold-text preloader-icon'/>
        <h1 className='gold-text preloader-title mt-4'>WATCHSTORE</h1>
        <p className='silver-text preloader-subtitle'>THE ART OF TIME</p>
        <div className='loader-line mt-4'></div>
      </div>
    </>
  )
}

export default Preloader