import React, { useState } from 'react'
import { fridgeData } from '../data/fridge'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const FridgePage = () => {
  const[selectedmodel,setselectedmodel]=useState([]);
  function modelhandler(model){
    if(selectedmodel.includes(model)){
      selectedmodel(selectedmodel.filter((value)=>value!==model))
    }else{
      setselectedmodel([...selectedmodel,model])

    }
  }

const filtered=selectedmodel.length===0?
fridgeData:fridgeData.filter((item)=>selectedmodel.includes(item.model))


  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className='pro-selected'>
        <h3>Filter by Model</h3>
        {
          fridgeData.map((value)=>{
            const{model}=value;
            return(
              <div className='pro-input' key={model}>
                <label>
                  <input type="checkbox" 
                  checked={selectedmodel.includes(model)}
                  onChange={()=>modelhandler(model)}
                  />
                  {model}
                </label>

              </div>
            )
          })

        }


      </div>

    
      <div className='pageSection'>
        {
            filtered.map((value)=>{
                const{id,image,brand,model}=value;
                return ( <div key={id}>
                  <Link to={`/fridges/${id}`}>
                   <div className="pageImg">
                    <img src={image} alt="" />
                    </div>
                  </Link>
                   
                    <div className="proModel">
                       {brand}{model}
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

export default FridgePage