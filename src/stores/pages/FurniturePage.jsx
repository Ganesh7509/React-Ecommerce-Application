import React, { useState } from 'react';
import { furnitureData } from '../data/furniture';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const FurniturePage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);

  // ✅ Handle checkbox change
  function brandHandler(brand) {
    if (selectedBrands.includes(brand)) {
      // remove brand
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      // add brand
      setSelectedBrands([...selectedBrands, brand]);
    }
  }

  // ✅ Filter data based on selected brands
  const filteredData =
    selectedBrands.length === 0
      ? furnitureData // show all if no filter
      : furnitureData.filter((item) => selectedBrands.includes(item.brand));

  return (
    <>
      <Navbar />

      <div className="fullpage">
        {/* ✅ LEFT FILTER SECTION */}
        <div className="pro-selected">
          <h3>Filter by Brand</h3>
          {furnitureData.map((value) => (
            <div className="pro-input" key={value.id}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(value.brand)}
                  onChange={() => brandHandler(value.brand)}
                />
                {value.brand}
              </label>
            </div>
          ))}
        </div>

        {/* ✅ RIGHT PRODUCT DISPLAY SECTION */}
        <div className="pageSection">
          {filteredData.map((value) => {
            const { id, image, brand, model, price } = value;
            return (
              <div key={id} className="product-card">
                <Link to={`/furniture/${id}`}>
                  <div className="pageImg">
                    <img src={image} alt={model} />
                  </div>
                </Link>
                <div className="proModel">
                  <h4>{brand}</h4>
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

export default FurniturePage;
