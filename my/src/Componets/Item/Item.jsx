import React from 'react';
import "./Item.css";
import { FaStar } from "react-icons/fa"; 
import star_dull_icon from "../../assets/star_dull_icon.png";

function Item(props) {
  const imageUrl = `http://localhost:5298${props.image.startsWith("/") ? "" : "/"}${props.image}`;

  return (
    <div className="item-card">
      <img src={imageUrl} alt={props.name} className="item-img" />

      <h3 className="item-title">{props.name}</h3>
      <div className="rating">
          <FaStar className='star' style={{ color: "#48e645ff"}}/>
          <FaStar className='star' style={{ color: "#48e645ff"}}/>
          <FaStar className='star' style={{ color: "#48e645ff"}}/>
          <FaStar className='star' style={{ color: "#48e645ff"}}/>
          <img src={star_dull_icon} alt="star" height="20px" />
      </div>
      <div className="item-prices">
        <div className="item-price-new">₹ {props.new_price}</div>
        <div className="item-price-old">₹ {props.old_price}</div>
      </div>
    </div>
  );
}

export default Item;
