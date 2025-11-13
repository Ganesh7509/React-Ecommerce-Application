import React, { useState } from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const KitchenPage = () => {
  const[selectedbrand,setselectedbrand]=useState([]);
  function brandhandler(brand){
    if(selectedbrand.includes(brand)){
      setselectedbrand(selectedbrand.filter((value)=>value!==brand))
    }else{
      setselectedbrand([...selectedbrand,brand])
    }

  }
  const filteredbrands=selectedbrand.length===0?
  kitchenData:kitchenData.filter((value)=>selectedbrand.includes(value.brand))
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by Brand</h3>
        {
          kitchenData.map((value)=>{
            const{brand}=value;
            return <div key={brand} className='pro-input'>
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
            filteredbrands.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                    <Link to={`/kitchen/${id}`}>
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

export default KitchenPage