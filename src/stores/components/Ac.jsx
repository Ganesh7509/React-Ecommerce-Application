import React from 'react'
import { acData } from '../data/ac'
const Ac = () => {
    const firstFiveImages=acData.slice(0,5)
  return (
    <>
    <div className="proTitle">
 <h2>Ac's</h2>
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

export default Ac