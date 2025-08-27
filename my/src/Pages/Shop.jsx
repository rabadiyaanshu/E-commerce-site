import React from 'react';
import Hero from '../Componets/Hero/Hero';
import Popular from '../Componets/Popular/Popular';
import Offers from '../Componets/Offers/Offers';
import NewCollections from '../Componets/NewCollection/NewCollections';
import NewsLetter from '../Componets/NewsLetter/NewsLetter';

function Shop() {
  return (
    <div className='container'>
      <Hero />
      <Popular />
      <Offers />
      <NewCollections />
      <NewsLetter />
    </div>
  );
}

export default Shop;