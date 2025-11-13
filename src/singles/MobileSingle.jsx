import React, { useState } from 'react'
import { mobileData } from '../stores/data/mobiles'
import { useParams } from 'react-router-dom'
import Navbar from '../stores/components/Navbar'
import { useCart } from '../stores/context/Cartcontext'
const MobileSingle = () => {
  console.log(useCart())
  const{cartitems,addtocart}=useCart()
 
  const {id}=useParams();
  
  const product=mobileData.find((value)=>{
    return value.id===String(id)
  })

  if (!product) {
    return <h2>Product  not found</h2>;
  }
  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          <img src={product.image} alt="" />
        </div>
        <div className="ind-details space">
          <div className="ind-company">
            <h2>{product.company}</h2>
          </div>
          <div className="ind-model space">
            <h3>{product.model}</h3>
          </div>
          <div className="ind-price space">
            <h2>{product.price}</h2>
          </div>
          <div className="ind-desc space">
            <p>{product.description}</p>
          </div>
          <button onClick={()=>addtocart(product)}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}

export default MobileSingle