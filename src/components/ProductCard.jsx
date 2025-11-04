// src/components/ProductCard.jsx
import React from 'react';
import './product.css';

export default function ProductCard({p}){
  return (
    <div className="product-card card">
      <img src={p.image} alt={p.title} style={{width:'100%',height:140,objectFit:'cover',borderRadius:8}}/>
      <h3 style={{marginTop:8,fontSize:16}}>{p.title}</h3>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
        <span style={{fontWeight:700}}>${p.price.toFixed(2)}</span>
        <button className="btn btn-primary">Add to Cart</button>
      </div>
    </div>
  );
}
