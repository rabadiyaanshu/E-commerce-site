import React, { useContext } from 'react';
import "./ProductDisplay.css";
import star_icon from "../../assets/star_icon.png";
import star_dull_icon from "../../assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';
import { useNavigate } from 'react-router-dom';

function ProductDisplay({ product }) {
  const { addTocart } = useContext(ShopContext);
  const navigate = useNavigate();

  if (!product) {
    return <div className="loading-text">Loading Product...</div>;
  }

  const handleAddToCart = () => {
    addTocart(product.id);
  };

  const handleBuyNow = () => {
    navigate('/checkout', { 
      state: {
        productToBuy: product,
        quantity: 1,
      },
    });
  };
  
  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
  {[...Array(3)].map((_, index) => (
    <img key={index} src={`http://localhost:5298/${product.imageUrl}`} alt={product.name} />
  ))}
</div>

<div className="productdisplay-image">
  <img className="productdisplay-main-img" src={`http://localhost:5298/${product.imageUrl}`} alt={product.name} />
</div>
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        <div className="productdisplay-right-star">
          {[...Array(4)].map((_, i) => (
            <img key={i} src={star_icon} alt="star" height="20px" />
          ))}
          <img src={star_dull_icon} alt="star" height="20px" />
          <p>(120)</p>
        </div>

        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">₹ {product.old_price || (product.price * 1.2).toFixed(2)}</div>
          <div className="productdisplay-right-price-new">₹ {product.new_price || product.price}</div>
        </div>

        <div className="productdisplay-right-discription">
          {product.description || "No description available for this product."}
        </div>

        <div className="productdisplay-right-size">
          <h2>Select Size</h2>
          <div className="productdisplay-right-sizes">
            {["S", "M", "L", "XL", "XXL"].map(size => (
              <div key={size}>{size}</div>
            ))}
          </div>
        </div>

        <button onClick={handleAddToCart}>ADD TO CART</button>
        <button onClick={handleBuyNow}>BUY NOW</button>

        <div className="productdisplay-right-category">
          <span>Category: <span>{product.category || "Not available"}</span></span>
        </div>

        <div className="productdisplay-right-category">
          <span>Tags: <span>{product.tags?.join(', ') || "Trending, Popular"}</span></span>
        </div>
      </div>
    </div>
  );
}

export default ProductDisplay;
