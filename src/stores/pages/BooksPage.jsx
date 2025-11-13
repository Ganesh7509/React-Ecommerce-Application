import React, { useState } from 'react'
import { booksData } from '../data/books'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
const BooksPage = () => {
  const[selectedauthors,setselectedauthors]=useState([]);
  function authorhandler(author){
    if(selectedauthors.includes(author)){
      setselectedauthors(selectedauthors.filter((value)=>value!==author))
    }else{
      setselectedauthors([...selectedauthors,author])
    }
  }
  const filteredauthors=selectedauthors.length===0?
  booksData:booksData.filter((value)=>{return selectedauthors.includes(value.author)})
  return (
    <>
    <Navbar></Navbar>
    <div className="fullpage">
      <div className="pro-selected">
        <h3>Filter by Author</h3>
        {
          booksData.map((value)=>{
            return(
              <div className='pro-input' key={value.author}>
                <label>
                  <input type="checkbox"
                  checked={selectedauthors.includes(value.author)}
                  onChange={()=>authorhandler(value.author)}
                   />
                  {value.author}
                </label>

                </div>
            )
          })
        }
      </div>
      <div className='pageSection'>
        {
            filteredauthors.map((value)=>{
                const{id,image,company,model}=value;
                return ( <div key={id}>
                  <Link to={`/books/${id}`}>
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

export default BooksPage;