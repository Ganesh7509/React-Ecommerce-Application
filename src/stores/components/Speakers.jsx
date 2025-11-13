import React from 'react'
import { speakerData } from '../data/speaker'
const Speakers = () => {
    const firstFiveImages=speakerData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Speakers</h2>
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

export default Speakers;