import React from 'react'
import {womanData} from '../data/woman'
const Women = () => {
    const firstFiveImages=womanData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Women wear</h2>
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

export default Women