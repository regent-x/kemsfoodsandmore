// src/components/HeroCarousel.jsx
import React, {useState, useEffect} from 'react';
import './hero.css';

const slides = [
  { title:'Taste Home Again – Authentic Ugali Flour', cta:'Shop Now', img:'/assets/hero1.jpg' },
  { title:'Spice Up Your Kitchen – Pilau Masala & Royco', cta:'Shop Now', img:'/assets/hero2.jpg' },
  { title:'Weekend Deals – Up to 30% Off Snacks', cta:'Shop Now', img:'/assets/hero3.jpg' }
];

export default function HeroCarousel(){
  const [index, setIndex] = useState(0);
  useEffect(()=>{
    const t = setInterval(()=> setIndex(i => (i+1)%slides.length), 4500);
    return ()=> clearInterval(t);
  },[]);
  const slide = slides[index];

  return (
    <section className="hero container">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>{slide.title}</h1>
          <p>Experience the rich flavors of Africa with our curated selection...</p>
          <div style={{marginTop:'1rem'}}>
            <button className="btn btn-primary">{slide.cta}</button>
            <button className="btn btn-ghost" style={{marginLeft:'0.75rem'}}>Browse Categories</button>
          </div>
        </div>
        <div className="hero-image card">
          <img src={slide.img} alt="" />
        </div>
      </div>
    </section>
  );
}
