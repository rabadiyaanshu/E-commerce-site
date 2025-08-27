import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./popular.css";
import Item from "../Item/Item.jsx";

function Popular() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5298/api/orders/top-women-products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
      })
      .catch(err => console.error(err));
  }, []);
  const handleClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className='popular'>
      <h1>POPULAR IN WOMEN</h1>
      <hr />
      <div className="popular-item">
         {products.map((item, i) => (
          <div key={i} onClick={() => handleClick(item.id)} style={{ cursor: 'pointer' }}>
         <Item
  key={i}
  id={item.id || i}
  name={item.name}
  image={item.imageUrl} 
  new_price={item.price}
  old_price={item.old_price || item.price + 500}
/>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Popular;
