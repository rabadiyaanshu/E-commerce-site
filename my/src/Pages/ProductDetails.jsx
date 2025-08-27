import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductDisplay from '../Componets/ProductDisplay/ProductDisplay.jsx';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5298/api/products`);
        const data = await res.json();
        const selected = data.find(p => p.id.toString() === id);
        setProduct(selected);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      } 
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2 style={{ textAlign: 'center' }}>Loading...</h2>;
  if (!product) return <h2 style={{ textAlign: 'center' }}>Product not found</h2>;

  return (
    <ProductDisplay product={product} />  
  );
};

export default ProductDetails;
