import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './index.css';

const Bottle = ({ className, style }) => (
  <img src="/bottle.png" alt="Drinko Bottle" className={`image-bottle ${className}`} style={style} />
);

const App = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Background Parallax: Scrolls the background image inside the fixed container
  const bgYPosition = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Main Parallax Bottle Animations
  const bY = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.85], ['20vh', '55vh', '35vh', '-20vh']); 
  const bX = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.85], ['-50%', '70%', '-50%', '-50%']); 
  const bRotate = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.85], [0, -10, 10, 15]); 
  const bScale = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.85], [2.8, 2.4, 2.8, 0.8]); // Increased initial scale to 2.8 and middle to 2.4
  const bOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.75, 0.85], [1, 1, 1, 0, 0]);

  return (
    <div className="app-container" ref={containerRef}>
      {/* Parallax Background */}
      <motion.div className="parallax-bg" style={{ backgroundPositionY: bgYPosition }} />

      {/* The Single Scrolling Bottle */}
      <motion.img 
        src="/bottle.png"
        alt="Main Parallax Bottle"
        className="main-parallax-bottle"
        style={{
          y: bY,
          x: bX,
          rotate: bRotate,
          scale: bScale,
          opacity: bOpacity
        }}
      />

      <nav>
        <div className="logo">Drinko</div>
        <div className="nav-center">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About Us</a>
          <a href="#new-arrivals">New Arrivals</a>
        </div>
        <button className="signup-btn">signup</button>
      </nav>

      <section className="hero" id="home">
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Drinko
        </motion.h1>
        
        {/* Placeholder for the bottle */}
        <div className="hero-bottle-container" style={{ height: '200px', marginTop: '-40px', marginBottom: '20px' }} />

        <motion.p
           className="hero-desc"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.5 }}
        >
          At Drinko, we believe water isn't just a necessity—it's a
          lifestyle. Our premium bottles are designed to keep your
          water pure, fresh, and always within reach.
        </motion.p>
        
        <motion.div 
           className="hero-buttons"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.7 }}
        >
          <button className="hero-btn">ShopNow</button>
          <button className="hero-btn">Explore Bottles</button>
        </motion.div>
      </section>

      <section className="about-section" id="about">
        <div className="about-left">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            About Us
          </motion.h2>

          <motion.div 
            className="about-block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Who We Are</h3>
            <p>Drinko is a modern hydration brand focused on delivering clean, safe, and stylish water bottles for everyday life. Whether you're at work, gym, or on the go, Drinko keeps you refreshed.</p>
          </motion.div>
          
          <motion.div 
            className="about-block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3>Our Mission</h3>
            <p>To make hydration simple, sustainable, and accessible for everyone.</p>
          </motion.div>

          <motion.div 
            className="about-block"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3>Our Vision</h3>
            <p>To become a trusted name in hydration across India and beyond.</p>
          </motion.div>
        </div>
        <div className="about-right" style={{ minHeight: '300px' }}>
          {/* Main bottle parallax ends up here */}
        </div>
      </section>

      {/* Giant Drinko Text Section */}
      <div className="giant-title-section" style={{ minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          className="footer-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          style={{ padding: '0', zIndex: 1, marginTop: '150px' }}
        >
          Drinko.
        </motion.div>
      </div>

      <section className="shop-section" id="shop">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Shop Now
        </motion.h2>
        <div className="products-grid">
          {[1, 2, 3, 4].map((item, index) => (
            <motion.div 
              className="product-card" 
              key={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
               <div className="card-top">
                 <span className="star-icon">★</span>
               </div>
               <div className="card-bottle-container">
                 <Bottle className="card-bottle" />
               </div>
               <div className="product-info">
                 <div className="product-header">
                   <h4>Drinko bottle 1</h4>
                   <span className="product-price">$ 45.00</span>
                 </div>
                 <span className="colours-label">colours</span>
                 <div className="colors">
                   <div className="color-dot" style={{ background: '#b03a2e' }}></div>
                   <div className="color-dot" style={{ background: '#239b56' }}></div>
                   <div className="color-dot" style={{ background: '#2874a6' }}></div>
                 </div>
                 <button className="add-to-cart">Add to Cart</button>
               </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-left">
            <h2>Drinko.</h2>
            <p>Stay refreshed, stay stylish.</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Drinko. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
