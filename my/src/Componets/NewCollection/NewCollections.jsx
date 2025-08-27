import React , { useEffect , useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import axios from "axios";
import "./NewCollections.css"
import Iteam from '../Item/Item'

function NewCollections() {
    const [newProducts , setNewProducts] = useState([]);
    const navigate = useNavigate();  

    useEffect(() => {
      axios.get("http://localhost:5298/api/products/newcollection")
      .then(res => {
          setNewProducts(res.data);
      })
      .catch(err => {
        console.error("Error Fetching new collection", err)
      });
    }, []);

    const handleClick = (id) => {
      navigate(`/product/${id}`);   
    };

  return (
    <div className='newcollections'>
        <h1>🆕 NEW COLLECTIONS</h1>
        <hr />
        <div className="collections">
            {newProducts.map((item,i) =>  (
              <div key={i} onClick={() => handleClick(item.id)} style={{ cursor : 'pointer'}}>
                <Iteam
                  key={i}   
                  id={item.id}
                  name={item.name}
                  image={item.imageUrl}
                  new_price={item.price}
                  old_price={item.old_price || item.price + 500}
                />
              </div>
            ))}
        </div>
    </div>
  ) 
}

export default NewCollections;
