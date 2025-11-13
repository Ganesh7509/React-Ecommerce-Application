import React from 'react'
import { watchData } from '../data/watch'
const Watch = () => {
    const firstFiveImages=watchData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Watches</h2>
    </div>
     <div>
        <div className="proSection">
            {
                firstFiveImages.map((value)=>{
                    const{id,brand,image}=value
                    return(
                        <div className='imgBox' key={id}>
                         <img className='proImage' src={image} alt={brand} />
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>
   
  )
}

export default Watch