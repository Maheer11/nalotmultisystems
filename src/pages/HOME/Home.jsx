import React, { useState, useEffect } from 'react';
import "./home.css"



function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [count, setCount] = useState(500);
  
  // Background images for the slider
  const backgroundImages = [
    'https://images.unsplash.com/p]hoto-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80', // Construction site
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80', // Modern building
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80', // Skyscrapers
    'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80'  // Construction work
  ];

  // Auto-slide functionality
  useEffect(() => {
   
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(slideInterval);
  }, [backgroundImages.length]);

  //Count Project Completed
  useEffect(() => {
    const start = 500
    const target = 520
    const countInterval = setInterval(() => {
      setCount((prev) => {
        if (prev < target) {
          return prev + 1
        } else {
          return start;
        }
    });
  }, 1000);
  return () => clearInterval(countInterval)
}, []);

  return (
    <div className="construction-home">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Background Image Slider */}
        <div className="hero-background-slider">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`background-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            ></div>
          ))}
          <div className="background-overlay"></div>
        </div>
        
        {/* Background Elements */}
        <div className="hero-background">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            {/* Main Headline */}
            <div className="hero-badge-wrapper">
              <span className="construction-badge">
                🚧 Building Tomorrow
              </span>
            </div>
            
            <h1 className="hero-title">
              CONSTRUCTION FOR THE
              <span className="title-highlight">
                NEW AGE ERA
              </span>
            </h1>
            
            <p className="hero-description">
              Engineering excellence through innovative construction solutions. We build the infrastructure that powers tomorrow's world.
            </p>
            
            {/* CTA Buttons */}
            <div className="hero-buttons">
              <button className="btn-primary">
                View Our Projects 🏗️
              </button>
              <button className="btn-secondary">
                Get Quote 📋
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number orange">{ count} +</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number yellow">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number orange">100+</div>
              <div className="stat-label">Expert Engineers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number yellow">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-section">
        <div className="services-container">
          <div className="services-header">
            <h2 className="services-title">
              Our Construction Services
            </h2>
            <p className="services-description">
              From foundation to finish, we deliver comprehensive construction solutions
            </p>
          </div>
          
          <div className="services-grid">
            {/* Commercial Construction */}
            <div className="service-card">
              <div className="service-icon">🏢</div>
              <h3 className="service-title">Commercial Buildings</h3>
              <p className="service-description">
                State-of-the-art office complexes, retail spaces, and industrial facilities built to modern standards.
              </p>
              <div className="service-link">
                Learn More →
              </div>
            </div>
            
            {/* Infrastructure */}
            <div className="service-card">
              <div className="service-icon">🛣️</div>
              <h3 className="service-title">Infrastructure</h3>
              <p className="service-description">
                Roads, bridges, and public works that connect communities and drive economic growth.
              </p>
              <div className="service-link">
                Learn More →
              </div>
            </div>
            
            {/* Residential */}
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3 className="service-title">Residential Projects</h3>
              <p className="service-description">
                Custom homes and residential developments designed for modern living and sustainability.
              </p>
              <div className="service-link">
                Learn More →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            Ready to Build Your Vision?
          </h2>
          <p className="cta-description">
            Let's discuss your next construction project and bring your ideas to life with our expertise.
          </p>
          <button className="cta-button">
            Start Your Project Today 🚀
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home;
