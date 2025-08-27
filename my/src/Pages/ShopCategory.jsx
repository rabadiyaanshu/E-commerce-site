import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../Css/ShopCategory.css";
import dropdown_icon from "../assets/dropdown_icon.png";
import Item from '../Componets/Item/Item'; 

function ShopCategory(props) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5298/api/products");
        const data = await res.json();

        console.log("All products from API:", data); 
        console.log("Category from props:", props.category); 

        const filtered = data.filter(p => p.category.toLowerCase() === props.category.toLowerCase());

        console.log("Filtered products:", filtered); 
        setProducts(filtered);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, [props.category]);

  const handleClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    
    <div className='shop-category '>
      <img className='shopcategory-banner' src={props.banner} alt="" />

      <div className="shopcategory-indexshort">
        <p>
          <span>Showing 1-{products.length}</span> Out Of {products.length} Products   
        </p>
        <div className="shopcategory-short">
          Sort by <img src={dropdown_icon} alt="dropdown" height="20px" />
        </div>
      </div>
      
      <div className="shopcategory_products">
        {products.map((item, i) => (
          <div key={i} onClick={() => handleClick(item.id)} style={{ cursor: 'pointer' }}>
            <Item
              id={item.id}
              name={item.name}
              image={item.imageUrl} 
              new_price={item.price}
              old_price={item.old_price || item.price + 500}
            />
          </div>
        ))}
      </div>

      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  );
}

export default ShopCategory;
