import React from 'react'
import { computerData } from '../data/computers'
const Computers = () => {
    const firstFiveImages=computerData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Computers </h2>
    </div>
   <div>
        <div className="proSection">
            {
                firstFiveImages.map((value)=>{
                    const{id,product,image}=value
                    return(
                        <div className='imgBox' key={id}>
                         <img className='proImage' src={image} alt={product} />
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>
  
  )
}

export default Computers