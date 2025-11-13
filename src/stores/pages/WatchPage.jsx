import React, { useState } from 'react'
import { watchData } from '../data/watch'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const WatchPage = () => {
  const[selectebrand,setselectedbrand]=useState([]);
  function brandhandler(brand){
    if(selectebrand.includes(brand)){
      setselectedbrand(selectebrand.filter((value)=>{return value!==brand}))
    }else{
      setselectedbrand([selectebrand,brand])
    }
  }
  const filter=selectebrand.length===0?
  watchData:watchData.filter((value)=>{
    return selectebrand.includes(value.brand)
  })
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by brand</h3>
        {
          watchData.map((value)=>{
            const{id,brand}=value
            return <div key={id} className='pro-input'>
              <label>
                <input type="checkbox" 
                checked={selectebrand.includes(brand)}
                  onChange={()=>brandhandler(brand)}
                />
                {brand}
              </label>

            </div>
          })
        }
      </div>
      <div className='pageSection'>
        {
            filter.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                    <Link to={`/watches/${id}`}>
              <div className="pageImg">
                    <img src={image} alt="" />
                    </div>
              </Link>
                    <div className="proModel">
                       {company},{model}
                    </div>
                </div>
                )

            })
        }

    </div>
    </div>
    
    </>
  
  )
}

export default WatchPage