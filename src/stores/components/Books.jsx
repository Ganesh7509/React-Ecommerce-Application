import React from 'react'
import { booksData } from '../data/books'
const Books = () => {
    const firstFiveImages=booksData.slice(0,5)
  return (
    <>
       <div className="proTitle">
 <h2>Books</h2>
    </div>
     <div>
        <div className="proSection">
            {
                firstFiveImages.map((value)=>{
                    const{id,title,image}=value
                    return(
                        <div className='imgBox' key={id}>
                         <img className='proImage' src={image} alt={title} />
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>
   
  )
}

export default Books