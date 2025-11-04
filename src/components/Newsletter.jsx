// src/components/Newsletter.jsx
import React, {useState} from 'react';
import './newsletter.css';

export default function Newsletter(){
  const [email,setEmail] = useState('');
  return (
    <section className="newsletter" style={{background: 'var(--green)', color: 'white', padding:'2rem 0', marginTop: '1rem'}}>
      <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:16}}>
        <div>
          <h3 style={{color:'white'}}>Get the latest deals and recipes</h3>
          <p style={{color:'#e8f2e8'}}>Subscribe to our newsletter</p>
        </div>
        <div style={{display:'flex',gap:8}}>
          <input aria-label="Email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} style={{padding:'.6rem .8rem',borderRadius:8,border:'none',minWidth:220}}/>
          <button className="btn btn-primary">Subscribe</button>
        </div>
      </div>
    </section>
  )
}
