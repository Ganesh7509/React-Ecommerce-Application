import React, { useState } from 'react'
import { mobileData } from '../data/mobiles'
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const MobilePage = () => {
  const [selectedcompany, setselectedcompany] = useState([]);

  function companyhandler(company) {
    if (selectedcompany.includes(company)) {
      setselectedcompany(selectedcompany.filter((value) => value !== company));
    } else {
      setselectedcompany([...selectedcompany, company]);
    }
  }

  const filtered =
    selectedcompany.length === 0
      ? mobileData
      : mobileData.filter((value) => selectedcompany.includes(value.company));

  return (
    <>
      <Navbar />
      <div className="fullpage">
        <div className="pro-selected">
          <h3>Filter by Company</h3>
          {mobileData.map((value) => {
            const { company } = value;
            return (
              <div key={company} className="pro-input">
                <label>
                  <input
                    type="checkbox"
                    checked={selectedcompany.includes(company)}
                    onChange={() => companyhandler(company)}
                  />
                  {company}
                </label>
              </div>
            );
          })}
        </div>

        <div className="pageSection">
          {filtered.map((value) => {
            const { id, image, company, model } = value;
            return (
              <div key={id}>
                <Link to={`/mobiles/${id}`}>
                  <div className="pageImg">
                    <img src={image} alt="" />
                  </div>
                </Link>
                <div className="proModel">
                  {company}, {model}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MobilePage;
