import React, { useState } from 'react'
import { tvData } from '../data/tv'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const TvPage = () => {
  const[selectedbrand,setselectedbrand]=useState([]);
  function brandhandler(brand){
    if(selectedbrand.includes(brand)){
      setselectedbrand(selectedbrand.filter((value)=>value!==brand))
    }else{
      setselectedbrand([...selectedbrand,brand])
    }
  }
  const filtered=selectedbrand.length===0?
  tvData:tvData.filter((value)=>{
   return  selectedbrand.includes(value.brand)
  })
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by brand</h3>
        {
          tvData.map((value)=>{
            const{model,brand}=value;
            return <div key={model} className='pro-input'>
              <label>
                <input type="checkbox" 
                checked={selectedbrand.includes(brand)}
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
            filtered.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                  <Link to={`/tv/${id}`}>
              <div className="pageImg">
                    <img src={image} alt="" />
                    </div>
              </Link>
                    <div className="proModel">
                       {company}{model}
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

export default TvPage