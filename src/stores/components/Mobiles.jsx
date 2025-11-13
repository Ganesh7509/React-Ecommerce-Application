import React from 'react'
import {mobileData}from '../data/mobiles'
const Mobiles = () => {
    const firstFiveImages=mobileData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Mobiles</h2>
    </div>
      <div className='proSection'>
        {firstFiveImages.map((value)=>{
            const{id,image,product}=value;
            return (
                <div className='imgBox' key={id}>
                    <img className='proImage' src={image} alt={product} />
                </div>
            )
        })}
    </div>
    </>
  
  )
}

export default Mobiles