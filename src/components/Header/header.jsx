import React from 'react'
import './header.css'
const header = () => {
  return (
    <div className="header">
        <div className="header-contents">
            <h2>Groceries & More, Right at Your Door.</h2>
            <button className='btn'>View Products</button>
        </div>
    </div>
  )
}

export default header