import React, { useState } from 'react';
import { 
  ShoppingCart, Heart, Search, Phone, MessageCircle, 
  Star, Package, Truck, Shield, Users, ChevronRight, 
  IceCream, Beef, Apple, Fish, Wheat, Coffee, 
  UtensilsCrossed, ChefHat, Leaf, Gift, Check, 
  Facebook, Instagram, Twitter, Mail, MapPin, Menu
} from 'lucide-react';

function App() {
  const [cartCount] = useState(3);

  const styles = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; background-color: #F9FAFB; }
    .app { min-height: 100vh; }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }
    .top-bar { background-color: #EA580C; color: white; font-size: 0.875rem; padding: 0.5rem 0; }
    .top-bar-content { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }
    .top-bar-left, .top-bar-right { display: flex; align-items: center; gap: 1rem; }
    .top-bar-item { display: flex; align-items: center; gap: 0.25rem; }
    .top-bar-right { font-weight: 600; }
    .header { background-color: white; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); position: sticky; top: 0; z-index: 1000; }
    .header-content { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 0; flex-wrap: wrap; }
    .logo { display: flex; align-items: center; gap: 0.5rem; }
    .logo-icon { font-size: 2rem; }
    .logo-text h1 { font-size: 1.5rem; font-weight: bold; color: #EA580C; margin: 0; }
    .logo-text p { font-size: 0.75rem; color: #6B7280; margin: 0; }
    .search-bar { flex: 1; max-width: 48rem; position: relative; }
    .search-bar input { width: 100%; padding: 0.75rem 3.5rem 0.75rem 1rem; border: 2px solid #FED7AA; border-radius: 0.5rem; font-size: 1rem; outline: none; }
    .search-bar input:focus { border-color: #EA580C; }
    .search-button { position: absolute; right: 0.5rem; top: 50%; transform: translateY(-50%); background-color: #EA580C; color: white; border: none; padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; display: flex; }
    .search-button:hover { background-color: #C2410C; }
    .header-actions { display: flex; align-items: center; gap: 1rem; }
    .whatsapp-button { display: flex; align-items: center; gap: 0.5rem; background-color: #16A34A; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }
    .whatsapp-button:hover { background-color: #15803D; }
    .icon-button { background: none; border: none; cursor: pointer; color: #374151; position: relative; padding: 0.25rem; }
    .icon-button:hover { color: #EA580C; }
    .cart-badge { position: absolute; top: -0.5rem; right: -0.5rem; background-color: #EF4444; color: white; font-size: 0.75rem; font-weight: bold; width: 1.25rem; height: 1.25rem; border-radius: 9999px; display: flex; align-items: center; justify-content: center; }
    .mobile-search { margin-top: 1rem; position: relative; width: 100%; }
    .mobile-search input { width: 100%; padding: 0.5rem 2.5rem 0.5rem 1rem; border: 2px solid #FED7AA; border-radius: 0.5rem; outline: none; }
    .mobile-search-icon { position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); color: #9CA3AF; }
    .hero { background: linear-gradient(135deg, #EA580C 0%, #DC2626 50%, #EA580C 100%); color: white; padding: 4rem 0; }
    .hero-content { display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: center; }
    .hero-badge { display: inline-block; background-color: #FBBF24; color: #1F2937; padding: 0.5rem 1rem; border-radius: 9999px; font-weight: bold; font-size: 0.875rem; margin-bottom: 1rem; }
    .hero-title { font-size: 2.5rem; font-weight: bold; margin-bottom: 1rem; line-height: 1.2; }
    .hero-description { font-size: 1.25rem; margin-bottom: 1.5rem; opacity: 0.9; }
    .hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; }
    .button { padding: 1rem 2rem; border-radius: 0.5rem; font-weight: bold; font-size: 1.125rem; cursor: pointer; border: none; }
    .button-primary { background-color: white; color: #EA580C; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
    .button-primary:hover { background-color: #F3F4F6; }
    .button-secondary { background-color: transparent; color: white; border: 2px solid white; }
    .button-secondary:hover { background-color: white; color: #EA580C; }
    .hero-image { text-align: center; }
    .hero-emoji { font-size: 6rem; }
    .trust-badges { padding: 2rem 0; background-color: white; border-bottom: 1px solid #E5E7EB; }
    .trust-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
    .trust-item { display: flex; align-items: center; gap: 0.75rem; justify-content: center; }
    .trust-icon { padding: 0.75rem; border-radius: 9999px; display: flex; }
    .trust-icon.orange { background-color: #FFEDD5; color: #EA580C; }
    .trust-icon.green { background-color: #D1FAE5; color: #059669; }
    .trust-icon.blue { background-color: #DBEAFE; color: #2563EB; }
    .trust-icon.emerald { background-color: #D1FAE5; color: #10B981; }
    .trust-title { font-weight: bold; color: #1F2937; }
    .trust-subtitle { font-size: 0.75rem; color: #6B7280; }
    .categories, .products, .testimonials { padding: 3rem 0; }
    .categories { background-color: #F9FAFB; }
    .products { background-color: white; }
    .testimonials { background-color: #F9FAFB; }
    .section-header { text-align: center; margin-bottom: 2rem; }
    .section-header h3 { font-size: 1.875rem; font-weight: bold; color: #1F2937; margin-bottom: 0.5rem; }
    .section-header p { color: #6B7280; font-size: 1rem; }
    .section-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; }
    .section-header-row h3 { font-size: 1.875rem; font-weight: bold; color: #1F2937; margin-bottom: 0.5rem; }
    .section-header-row p { color: #6B7280; }
    .link-button { background: none; border: none; color: #EA580C; font-weight: 600; cursor: pointer; font-size: 1rem; }
    .category-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
    .category-card { padding: 1.5rem; border-radius: 0.75rem; color: white; cursor: pointer; transition: all 0.3s; }
    .category-card:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); transform: translateY(-4px); }
    .category-name { font-size: 1.125rem; font-weight: bold; margin: 0.75rem 0 0.25rem 0; }
    .category-count { font-size: 0.875rem; opacity: 0.9; margin-bottom: 0.75rem; }
    .category-link { display: flex; align-items: center; font-size: 0.875rem; font-weight: 600; }
    .product-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1.5rem; }
    .product-card { background-color: white; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); border: 1px solid #E5E7EB; overflow: hidden; }
    .product-card:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
    .product-image { background-color: #F3F4F6; height: 12rem; display: flex; align-items: center; justify-content: center; position: relative; }
    .product-emoji { font-size: 4rem; }
    .product-badge { position: absolute; top: 0.75rem; left: 0.75rem; color: white; font-size: 0.75rem; font-weight: bold; padding: 0.25rem 0.75rem; border-radius: 9999px; }
    .badge-hot { background: linear-gradient(to right, #EF4444, #EA580C); animation: pulse 2s infinite; }
    .badge-bestseller { background-color: #FBBF24; color: #1F2937; }
    .badge-new { background-color: #8B5CF6; }
    .badge-trending { background-color: #3B82F6; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .stock-badge { position: absolute; top: 0.75rem; right: 0.75rem; background-color: #10B981; color: white; font-size: 0.75rem; font-weight: bold; padding: 0.25rem 0.5rem; border-radius: 9999px; display: flex; align-items: center; gap: 0.25rem; }
    .product-info { padding: 1rem; }
    .product-name { font-size: 1.125rem; font-weight: bold; color: #1F2937; margin-bottom: 0.25rem; }
    .product-weight { font-size: 0.875rem; color: #6B7280; margin-bottom: 0.5rem; }
    .product-rating { display: flex; align-items: center; margin-bottom: 0.75rem; }
    .stars { display: flex; gap: 0.125rem; }
    .star-filled { color: #FBBF24; fill: #FBBF24; }
    .star-empty { color: #D1D5DB; }
    .rating-text { font-size: 0.75rem; color: #6B7280; margin-left: 0.5rem; }
    .price-container { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem; }
    .product-price { font-size: 1.5rem; font-weight: bold; color: #EA580C; }
    .product-old-price { font-size: 0.875rem; color: #9CA3AF; text-decoration: line-through; }
    .add-to-cart-button { width: 100%; background-color: #EA580C; color: white; padding: 0.75rem; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .add-to-cart-button:hover { background-color: #C2410C; }
    .newsletter { padding: 2rem 0; background: linear-gradient(to right, #9333EA, #DB2777); }
    .newsletter-content { display: flex; flex-direction: column; align-items: center; color: white; gap: 1rem; }
    .newsletter-title { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; }
    .newsletter-title h3 { font-size: 1.5rem; font-weight: bold; margin: 0; }
    .newsletter-text p { font-size: 1.125rem; opacity: 0.9; margin: 0; }
    .newsletter-form { display: flex; gap: 0.5rem; width: 100%; max-width: 500px; }
    .newsletter-form input { flex: 1; padding: 0.75rem 1rem; border-radius: 0.5rem; border: none; outline: none; }
    .newsletter-form button { background-color: white; color: #9333EA; padding: 0.75rem 1.5rem; border: none; border-radius: 0.5rem; font-weight: bold; cursor: pointer; }
    .testimonials-title { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 0.5rem; }
    .star-icon { color: #FBBF24; fill: #FBBF24; }
    .overall-rating { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-top: 0.5rem; }
    .overall-rating span { color: #6B7280; font-weight: 600; }
    .testimonial-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
    .testimonial-card { background-color: white; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); padding: 1.5rem; border-left: 4px solid #EA580C; }
    .testimonial-stars { display: flex; margin-bottom: 0.75rem; }
    .testimonial-text { color: #374151; font-style: italic; margin-bottom: 1rem; }
    .testimonial-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; }
    .testimonial-author { display: flex; align-items: center; }
    .author-avatar { width: 2.5rem; height: 2.5rem; background-color: #FED7AA; border-radius: 9999px; margin-right: 0.75rem; }
    .author-name { font-weight: 600; color: #1F2937; font-size: 0.875rem; margin: 0; }
    .author-location { font-size: 0.75rem; color: #6B7280; margin: 0; }
    .verified-badge { background-color: #DBEAFE; color: #2563EB; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; display: flex; align-items: center; gap: 0.25rem; }
    .testimonial-date { font-size: 0.75rem; color: #9CA3AF; margin-top: 0.75rem; }
    .footer { background-color: #1F2937; color: white; padding: 3rem 0; }
    .footer-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; margin-bottom: 2rem; }
    .footer-column h5 { font-size: 1.125rem; font-weight: bold; margin-bottom: 1rem; }
    .footer-logo { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
    .footer-logo-icon { font-size: 2rem; }
    .footer-logo h4 { font-size: 1.5rem; font-weight: bold; color: #FB923C; margin: 0; }
    .footer-description { color: #9CA3AF; margin-bottom: 1rem; }
    .footer-social { display: flex; gap: 0.75rem; }
    .footer-social svg { cursor: pointer; }
    .footer-social svg:hover { color: #FB923C; }
    .footer-column ul { list-style: none; padding: 0; }
    .footer-column ul li { color: #9CA3AF; margin-bottom: 0.5rem; cursor: pointer; }
    .footer-column ul li:hover { color: #FB923C; }
    .contact-list li { display: flex; align-items: center; gap: 0.5rem; }
    .footer-bottom { border-top: 1px solid #374151; padding-top: 2rem; text-align: center; color: #9CA3AF; }
    .whatsapp-float { position: fixed; bottom: 1.5rem; right: 1.5rem; background-color: #16A34A; color: white; padding: 1rem; border: none; border-radius: 9999px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); cursor: pointer; z-index: 1000; display: flex; }
    .whatsapp-float:hover { background-color: #15803D; }
    @media (min-width: 768px) {
      .mobile-only { display: flex !important; }
      .hero-content { grid-template-columns: 1fr 1fr; }
      .hero-title { font-size: 3rem; }
      .hero-emoji { font-size: 9rem; }
      .trust-grid { grid-template-columns: repeat(4, 1fr); }
      .category-grid { grid-template-columns: repeat(4, 1fr); }
      .product-grid { grid-template-columns: repeat(2, 1fr); }
      .testimonial-grid { grid-template-columns: repeat(3, 1fr); }
      .footer-grid { grid-template-columns: repeat(4, 1fr); }
      .newsletter-content { flex-direction: row; justify-content: space-between; }
      .newsletter-form { width: auto; min-width: 20rem; }
    }
    @media (min-width: 1024px) {
      .product-grid { grid-template-columns: repeat(4, 1fr); }
    }
    @media (max-width: 767px) {
      .desktop-only { display: none !important; }
    }
  `;

  React.useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  const products = [
    { id: 1, name: "Jollof Rice Mix", weight: "500g", price: 12.99, oldPrice: 15.99, rating: 4.8, reviews: 124, badge: "HOT DEAL", badgeType: "hot", emoji: "🍚", inStock: true },
    { id: 2, name: "Frozen Croaker Fish", weight: "6 lbs", price: 24.99, rating: 4.9, reviews: 89, badge: "BEST SELLER", badgeType: "bestseller", emoji: "🐟", inStock: true },
    { id: 3, name: "Plantain Fufu", weight: "681g", price: 8.99, rating: 4.7, reviews: 156, badge: "NEW", badgeType: "new", emoji: "🥘", inStock: true },
    { id: 4, name: "Palm Oil (Red)", weight: "1L", price: 18.99, rating: 4.9, reviews: 203, badge: "TRENDING", badgeType: "trending", emoji: "🫙", inStock: true }
  ];

  const categories = [
    { name: "Frozen Foods", icon: IceCream, count: "120+", gradient: "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)" },
    { name: "Fresh Meat", icon: Beef, count: "85+", gradient: "linear-gradient(135deg, #F87171 0%, #DC2626 100%)" },
    { name: "Fish & Seafood", icon: Fish, count: "60+", gradient: "linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)" },
    { name: "Fresh Produce", icon: Apple, count: "95+", gradient: "linear-gradient(135deg, #4ADE80 0%, #16A34A 100%)" },
    { name: "Grains & Rice", icon: Wheat, count: "45+", gradient: "linear-gradient(135deg, #FBBF24 0%, #D97706 100%)" },
    { name: "Beverages", icon: Coffee, count: "70+", gradient: "linear-gradient(135deg, #FB923C 0%, #EA580C 100%)" },
    { name: "Spices", icon: UtensilsCrossed, count: "110+", gradient: "linear-gradient(135deg, #FB7185 0%, #E11D48 100%)" },
    { name: "Ready to Eat", icon: ChefHat, count: "55+", gradient: "linear-gradient(135deg, #C084FC 0%, #9333EA 100%)" }
  ];

  const testimonials = [
    { name: "Amara Johnson", location: "Lagos → Toronto", rating: 5, text: "Finally found authentic Nigerian products! The jollof rice mix tastes just like home. Fast delivery too!", date: "2 days ago" },
    { name: "Kwame Osei", location: "Accra → Vancouver", rating: 5, text: "Best African grocery store online. Fresh products, great prices, and excellent customer service.", date: "1 week ago" },
    { name: "Fatima Hassan", location: "Kano → Calgary", rating: 5, text: "Love this store! They have everything I need. The WhatsApp support is super helpful and friendly.", date: "3 weeks ago" }
  ];

  return (
    <div className="app">
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="top-bar-left">
              <span className="top-bar-item"><Phone size={14} /> +1 (825) 365-9480</span>
              <span className="top-bar-item desktop-only"><Mail size={14} /> support@afrobasket.com</span>
            </div>
            <div className="top-bar-right">
              <Truck size={14} /><span>FREE Delivery on orders over $50!</span>
            </div>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">🛒</div>
              <div className="logo-text">
                <h1>Kems Foods And more</h1>
                <p>Home Away From Home</p>
              </div>
            </div>
            <div className="search-bar desktop-only">
              <input type="text" placeholder="Search for Jollof rice, plantain, egusi..." />
              <button className="search-button"><Search size={20} /></button>
            </div>
            <div className="header-actions">
              <button className="whatsapp-button desktop-only"><MessageCircle size={20} /><span>WhatsApp</span></button>
              <button className="icon-button"><Heart size={24} /></button>
              <button className="icon-button">
                <ShoppingCart size={24} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>
            </div>
          </div>
          <div className="mobile-search mobile-only">
            <input type="text" placeholder="Search products..." />
            <Search className="mobile-search-icon" size={20} />
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div>
              <div className="hero-badge">⚡ WEEKEND SPECIAL - UP TO 30% OFF</div>
              <h2 className="hero-title">Your Trusted Source for Authentic African Groceries</h2>
              <p className="hero-description">Fresh ingredients, traditional flavors, delivered to your door. Shop 500+ products from Nigeria, Ghana, Kenya & more!</p>
              <div className="hero-buttons">
                <button className="button button-primary">Shop Now →</button>
                <button className="button button-secondary">View Deals</button>
              </div>
            </div>
            <div className="hero-image"><div className="hero-emoji">🥘</div></div>
          </div>
        </div>
      </section>

      <section className="trust-badges">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item"><div className="trust-icon orange"><Truck size={28} /></div><div><p className="trust-title">Fast Delivery</p><p className="trust-subtitle">2-3 Business Days</p></div></div>
            <div className="trust-item"><div className="trust-icon green"><Shield size={28} /></div><div><p className="trust-title">Secure Payment</p><p className="trust-subtitle">100% Protected</p></div></div>
            <div className="trust-item"><div className="trust-icon blue"><Users size={28} /></div><div><p className="trust-title">Community</p><p className="trust-subtitle">10,000+ Customers</p></div></div>
            <div className="trust-item"><div className="trust-icon emerald"><Leaf size={28} /></div><div><p className="trust-title">Fresh Quality</p><p className="trust-subtitle">Daily Restocking</p></div></div>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h3>Shop by Category</h3>
            <p>Find exactly what you're craving</p>
          </div>
          <div className="category-grid">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div key={idx} className="category-card" style={{ background: cat.gradient }}>
                  <Icon size={32} />
                  <h4 className="category-name">{cat.name}</h4>
                  <p className="category-count">{cat.count} Products</p>
                  <div className="category-link">Shop Now <ChevronRight size={16} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="products">
        <div className="container">
          <div className="section-header-row">
            <div><h3>Hot Deals This Week 🔥</h3><p>Limited time offers - Don't miss out!</p></div>
            <button className="link-button desktop-only">View All Products →</button>
          </div>
          <div className="product-grid">
            {products.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-image">
                  <span className="product-emoji">{p.emoji}</span>
                  <span className={`product-badge badge-${p.badgeType}`}>{p.badge}</span>
                  {p.inStock && <span className="stock-badge"><Check size={12} /> In Stock</span>}
                </div>
                <div className="product-info">
                  <h4 className="product-name">{p.name}</h4>
                  <p className="product-weight">{p.weight}</p>
                  <div className="product-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} className={i < Math.floor(p.rating) ? 'star-filled' : 'star-empty'} />)}
                    </div>
                    <span className="rating-text">{p.rating} ({p.reviews})</span>
                  </div>
                  <div className="price-container">
                    <span className="product-price">${p.price}</span>
                    {p.oldPrice && <span className="product-old-price">${p.oldPrice}</span>}
                  </div>
                  <button className="add-to-cart-button"><ShoppingCart size={18} />Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div>
              <div className="newsletter-title"><Gift size={32} /><h3>Join Our Newsletter</h3></div>
              <div className="newsletter-text"><p>Get 10% off your first order + weekly deals!</p></div>
            </div>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <div className="testimonials-title"><Star className="star-icon" size={32} /><h3>What Our Customers Say</h3></div>
            <div className="overall-rating">
              <div className="rating-stars">{[...Array(5)].map((_, i) => <Star key={i} size={20} className="star-filled" />)}</div>
              <span>4.9/5 from 2,430 reviews</span>
            </div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-stars">{[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="star-filled" />)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-footer">
                  <div className="testimonial-author">
                    <div className="author-avatar"></div>
                    <div>
                      <p className="author-name">{t.name}</p>
                      <p className="author-location">{t.location}</p>
                    </div>
                  </div>
                  <div className="verified-badge"><Check size={12} /> Verified</div>
                </div>
                <p className="testimonial-date">{t.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <div className="footer-logo-icon">🛒</div>
                <h4>KemsFoodsAndMore</h4>
              </div>
              <p className="footer-description">Your trusted source for authentic African groceries. Bringing home to your doorstep.</p>
              <div className="footer-social">
                <Facebook size={24} />
                <Instagram size={24} />
                <Twitter size={24} />
              </div>
            </div>
            <div className="footer-column">
              <h5>Quick Links</h5>
              <ul>
                <li>About Us</li>
                <li>Shop All</li>
                <li>Weekly Deals</li>
                <li>New Arrivals</li>
              </ul>
            </div>
            <div className="footer-column">
              <h5>Customer Service</h5>
              <ul>
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns Policy</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div className="footer-column">
              <h5>Contact</h5>
              <ul className="contact-list">
                <li><Phone size={18} /> +1 (825) 365-9480</li>
                <li><Mail size={18} /> support@afrobasket.com</li>
                <li><MessageCircle size={18} /> WhatsApp Support 24/7</li>
                <li><MapPin size={18} /> Edmonton, Alberta, Canada</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 KemsFoodsAndMore. All rights reserved. Made by AIF.</p>
          </div>
        </div>
      </footer>

      <button className="whatsapp-float"><MessageCircle size={28} /></button>
    </div>
  );
}

export default App;