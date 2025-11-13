import React, { useState } from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { acData } from '../data/ac';
const ComputerPage = () => {
  const[selectedCompanies,setSelectedCompanies]=useState([]);
  function companyhandler(company){
    if(selectedCompanies.includes(company)){
      setSelectedCompanies(selectedCompanies.filter((value)=>value !==company))
    }
    else{
      setSelectedCompanies([...selectedCompanies,company])
    }
  }
 const filteredData=selectedCompanies.length===0?
 computerData:computerData.filter((item)=>selectedCompanies.includes(item.company));
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by Company</h3>
        {
          computerData.map((value)=>{
            return(
              <div className='pro-input' key={value.company}>
                <label>
                  <input type="checkbox"
                  checked={selectedCompanies.includes(value.company)} 
                  onChange={()=>companyhandler(value.company)}
                  />
                  {value.company}
                </label>


              </div>
            )
          })
        }
      </div>
      <div className='pageSection'>
        {
            filteredData.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                  <Link to={`/computers/${id}`}>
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

export default ComputerPage;