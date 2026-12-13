import React from "react";
import "./AboutUs.css";

function AboutUs() {

  return (
    <div className="about-page">

      {/* Navbar */}
      <nav className="about-navbar">

        <div className="about-logo">
          🍽️ Food<span>Paradise</span>
        </div>

        <div className="about-nav-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about" className="active">About Us</a>
          <a href="/cart">🛒 Cart</a>
        </div>

      </nav>


      {/* Hero Section */}
      <section className="about-hero">

        <div className="about-hero-content">

          <span className="about-tag">WELCOME TO FOOD PARADISE</span>

          <h1>
            Good Food.<br />
            <span>Great Memories.</span>
          </h1>

          <p>
            We believe that food is more than just a meal.
            It is happiness, love, and a reason to bring
            people together.
          </p>

          <a href="#our-story" className="about-btn">
            Discover Our Story →
          </a>

        </div>

        <div className="about-hero-image">

          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="Restaurant delicious food"
          />

        </div>

      </section>


      {/* Our Story */}
      <section className="about-story" id="our-story">

        <div className="story-image">

          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
            alt="Delicious food"
          />

        </div>

        <div className="story-content">

          <span className="section-tag">OUR STORY</span>

          <h2>
            Bringing People Together Through
            <span> Delicious Food</span>
          </h2>

          <p>
            Food Paradise was created with a simple idea:
            to make delicious food accessible to everyone.
            We bring together a variety of vegetarian and
            non-vegetarian dishes prepared with quality
            ingredients and great care.
          </p>

          <p>
            From traditional Indian biryanis to delicious
            starters and refreshing meals, we offer something
            special for every food lover.
          </p>

          <a href="/veg" className="story-btn">
            Explore Our Menu →
          </a>

        </div>

      </section>


      {/* Mission and Vision */}
      <section className="mission-section">

        <div className="mission-heading">

          <span className="section-tag">WHAT DRIVES US</span>

          <h2>Our Mission & Vision</h2>

          <p>Our values guide everything we do.</p>

        </div>

        <div className="mission-cards">

          <div className="mission-card">

            <div className="mission-icon">🎯</div>

            <h3>Our Mission</h3>

            <p>
              To serve delicious, quality food with excellent
              service and create memorable dining experiences
              for every customer.
            </p>

          </div>

          <div className="mission-card">

            <div className="mission-icon">🌟</div>

            <h3>Our Vision</h3>

            <p>
              To become a trusted food destination where
              everyone can discover their favourite dishes
              and enjoy every moment.
            </p>

          </div>

        </div>

      </section>


      {/* Why Choose Us */}
      <section className="why-section">

        <div className="why-heading">

          <span className="section-tag">WHY FOOD PARADISE?</span>

          <h2>Why Choose Us?</h2>

          <p>We focus on making every food experience special.</p>

        </div>

        <div className="why-grid">

          <div className="why-card">
            <div>🥗</div>
            <h3>Fresh Ingredients</h3>
            <p>We focus on quality ingredients for delicious meals.</p>
          </div>

          <div className="why-card">
            <div>👨‍🍳</div>
            <h3>Expert Preparation</h3>
            <p>Every dish is prepared with attention and care.</p>
          </div>

          <div className="why-card">
            <div>🍱</div>
            <h3>Variety of Food</h3>
            <p>Explore a wide range of vegetarian and non-vegetarian dishes.</p>
          </div>

          <div className="why-card">
            <div>❤️</div>
            <h3>Customer Happiness</h3>
            <p>Your satisfaction and happiness matter to us.</p>
          </div>

        </div>

      </section>


      {/* Statistics */}
      <section className="about-stats">

        <div className="stat-box">
          <h2>20+</h2>
          <p>Veg Dishes</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <p>Non-Veg Dishes</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Food Passion</p>
        </div>

        <div className="stat-box">
          <h2>24/7</h2>
          <p>Online Access</p>
        </div>

      </section>


      {/* Contact Section */}
      <section className="about-contact">

        <span className="section-tag">GET IN TOUCH</span>

        <h2>We'd Love to Hear From You!</h2>

        <p>
          Have questions or suggestions? We are always happy
          to hear from our food lovers.
        </p>

        <a href="mailto:foodparadise@example.com" className="contact-btn">
          Contact Us →
        </a>

      </section>


      {/* Footer */}
      <footer className="about-footer">

        <h2>🍽️ Food Paradise</h2>

        <p>Good Food, Good Mood!</p>

        <div className="about-footer-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <p>© 2026 Food Paradise. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default AboutUs;