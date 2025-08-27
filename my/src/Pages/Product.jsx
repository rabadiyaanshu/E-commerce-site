import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Bredcrums from '../Componets/Bredcrums/BredCrums';
import ProductDisplay from '../Componets/ProductDisplay/ProductDisplay';
import Discription from '../Componets/Discription/Discription';
import ReletedProducts from '../Componets/ReletedProducts/ReletedProducts';

function Product() {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  console.log("productId:", productId);
  console.log("all_product:", all_product);

  
  if (!all_product || all_product.length === 0) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>;
  }

  const product = all_product.find((e) => e.id === Number(productId));
  console.log("Selected product:", product);

  return (
    <div>
      {product ? (
        <>
          <Bredcrums product={product} />
          <ProductDisplay product={product} />
          <Discription />
          <ReletedProducts />
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem', fontSize: '1.2rem' }}>
          Product not found with ID: {productId}
        </div>
      )}
    </div>
  );
}

export default Product;
