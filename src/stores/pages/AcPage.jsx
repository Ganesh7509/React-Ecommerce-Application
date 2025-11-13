
import React, { useState } from 'react';
import { acData } from '../data/ac';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const AcPage = () => {
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  // ✅ When user checks/unchecks a company
  function companyHandler(company) {
    if (selectedCompanies.includes(company)) {
      // remove company if already selected
      setSelectedCompanies(selectedCompanies.filter((item) => item !== company));
    } else {
      // add company if not selected
      setSelectedCompanies([...selectedCompanies, company]);
    }
  }

  // ✅ Filter data based on selected companies
  const filteredData =
    selectedCompanies.length === 0
      ? acData // if nothing selected → show all
      : acData.filter((item) => selectedCompanies.includes(item.company));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/*  LEFT SIDE FILTER SECTION */}
        <div className="pro-selected">
          <h3>Filter by Company</h3>
          {acData.map((value) => (
            <div className="pro-input" key={value.company}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedCompanies.includes(value.company)}
                  onChange={() => companyHandler(value.company)}
                />
                {value.company}
              </label>
            </div>
          ))}
        </div>

        {/* ✅ RIGHT SIDE PRODUCTS SECTION */}
        <div className="pageSection">
          {filteredData.map((value) => {
            const { id, image, company, model, price } = value;
            return (
              <div key={id} className="product-card">
                <Link to={`/ac/${id}`}>
                  <div className="pageImg">
                    <img src={image} alt={model} />
                  </div>
                </Link>
                <div className="proModel">
                  <h4>{company}</h4>
                  <p>{model}</p>
                  <p>₹{price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default AcPage;
