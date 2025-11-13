import React from 'react'
import { menData } from '../data/men'
const Mens = () => {
    const firstFiveImages=menData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Mens Wear</h2>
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

export default Mens