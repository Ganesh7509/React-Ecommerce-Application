import React, { useState } from 'react'
import { speakerData } from '../data/speaker'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const SpeakerPage = () => {
  const[selectedbrand,setselectedbrand]=useState([]);
  function brandhandler(brand){
    if(selectedbrand.includes(brand)){
      setselectedbrand(selectedbrand.filter((value)=>value!==brand))
    }
else{
  setselectedbrand([...selectedbrand,brand])
}
  }
  const filtered=selectedbrand.length===0?
  speakerData:speakerData.filter((value)=>selectedbrand.includes(value.brand))
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by Model</h3>
        {
          speakerData.map((value)=>{
            const{brand}=value;
            return (
              <div key={brand} className='pro-input'>
                <label >
                  <input type="checkbox"
                  checked={selectedbrand.includes(brand)}
                  onChange={()=>brandhandler(brand)} />
                  {brand}
                </label>

              </div>
            )
          })
        }
      </div>
      <div className='pageSection'>
        {
            filtered.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                   <Link to={`/speakers/${id}`}>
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

export default SpeakerPage