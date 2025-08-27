import React from 'react';
import "./Item.css";

function Item(props) {
  const imageUrl = `http://localhost:5298${props.image.startsWith("/") ? "" : "/"}${props.image}`;

  return (
    <div className="item">
      <img src={imageUrl} alt={props.name} />
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-price-new">₹{props.new_price}</div>
        <div className="item-price-old">₹{props.old_price}</div>
      </div>
    </div>
  );
}

export default Item;
