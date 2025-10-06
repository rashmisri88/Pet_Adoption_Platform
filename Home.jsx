import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Find Your New Best Friend 🐶🐱</h1>
        <p>Adopt, don’t shop! Give a loving home to a pet in need.</p>
        <Link to="/browse" className="cta-btn">Browse Pets</Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <div className="icon">🐾</div>
          <h3>Easy Adoption</h3>
          <p>Browse, choose, and adopt in just a few steps.</p>
          <span className="stat">500+ Pets Adopted</span>
        </div>

        <div className="feature-card">
          <div className="icon">❤️</div>
          <h3>Health Checked</h3>
          <p>All pets are vaccinated and medically cleared.</p>
          <span className="stat">100% Vaccinated</span>
        </div>

        <div className="feature-card">
          <div className="icon">🏠</div>
          <h3>Loving Homes</h3>
          <p>We connect pets only with caring families.</p>
          <span className="stat">1000+ Happy Families</span>
        </div>
      </section>
    </div>
  );
};

export default Home;
