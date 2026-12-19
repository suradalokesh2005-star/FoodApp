import React from "react";
import "./Home.css";


function Home() {

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          {/* BITEIN LOGO */}
          <div className="bitein-logo">
            <span className="bitein-icon">🍴</span>
            <span>BiteIn</span>
            <span className="logo-dot">.</span>
          </div>

          <span className="hero-tagline">
            EVERY BITE BEGINS HERE
          </span>

          <h1>
            Discover the Best Food
            <br />
            & Drinks in
            <span> Hyderabad</span>
          </h1>

          <p>
            From delicious biryani to mouth-watering desserts,
            discover amazing food and order your favourites
            right to your doorstep.
          </p>

          {/* SEARCH BAR */}
          <div className="home-search">

            <span>📍</span>

            <input
              type="text"
              placeholder="Hyderabad, Telangana"
            />

            <div className="search-divider"></div>

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search restaurants and dishes..."
            />

          </div>

          {/* BUTTONS */}
          <div className="hero-buttons">

            <button
              className="explore-btn"
              onClick={() => window.location.href = "/veg"}
            >
              Explore Food →
            </button>

            <button
              className="about-btn"
              onClick={() => window.location.href = "/aboutus"}
            >
              Discover More
            </button>

            

          </div>

          {/* STATISTICS */}
          <div className="hero-stats">

            <div>
              <h3>100+</h3>
              <span>Food Choices</span>
            </div>

            <div>
              <h3>50+</h3>
              <span>Delicious Dishes</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Food Happiness</span>
            </div>

          </div>

        </div>

      </section>


      {/* WELCOME SECTION */}
      <section className="welcome-section">

        <div className="welcome-content">

          <span className="section-tag">
            WELCOME TO BITEIN
          </span>

          <h2>
            Good Food.
            Great Mood.
            <span> Delivered Fresh.</span>
          </h2>

          <p>
            BiteIn makes discovering and ordering food simple.
            Explore nearby restaurants, browse delicious menus,
            discover exciting food experiences and enjoy your
            favourite meals from the comfort of your home.
          </p>

          <div className="welcome-features">

            <div>✓ Fresh & Delicious Food</div>
            <div>✓ Easy Online Ordering</div>
            <div>✓ Convenient Food Delivery</div>

          </div>

          <button
            className="welcome-btn"
            onClick={() => window.location.href = "/veg"}
          >
            Explore Our Menu →
          </button>

        </div>


        <div className="welcome-image">

          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food"
          />

          <div className="image-label">

            <span>❤️</span>

            <div>
              <h4>Made for Food Lovers</h4>
              <p>Discover something delicious</p>
            </div>

          </div>

        </div>

      </section>


      {/* SERVICES SECTION */}
      <section className="services-section">

        <div className="section-heading">

          <span className="section-tag">
            OUR SERVICES
          </span>

          <h2>
            Everything You Need,
            <span> In One Place</span>
          </h2>

          <p>
            Discover a better way to enjoy your favourite food.
          </p>

        </div>


        <div className="service-container">

          {/* SERVICE 1 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
                alt="Online food ordering"
              />
            </div>

            <div className="service-details">

              <span className="service-number">01</span>

              <h3>Online Food Ordering</h3>

              <p>
                Explore a wide variety of dishes and order
                your favourite meals online with ease.
              </p>

            </div>

          </div>


          {/* SERVICE 2 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700"
                alt="Restaurant discovery"
              />
            </div>

            <div className="service-details">

              <span className="service-number">02</span>

              <h3>Restaurant Discovery</h3>

              <p>
                Find popular restaurants, explore their menus
                and discover exciting food experiences.
              </p>

            </div>

          </div>


          {/* SERVICE 3 */}
          <div className="service-card">

            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=700"
                alt="Food delivery"
              />
            </div>

            <div className="service-details">

              <span className="service-number">03</span>

              <h3>Doorstep Delivery</h3>

              <p>
                Enjoy convenient food delivery and get
                delicious meals delivered to your home.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE BITEIN */}
      <section className="why-section">

        <div className="section-heading">

          <span className="section-tag">
            WHY BITEIN?
          </span>

          <h2>
            Why Food Lovers
            <span> Choose Us</span>
          </h2>

          <p>
            Everything that makes your food experience special.
          </p>

        </div>


        <div className="why-container">

          <div className="why-card">

            <div className="why-icon">🍔</div>

            <h3>Endless Choices</h3>

            <p>
              Explore different cuisines, dishes and flavours.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">⭐</div>

            <h3>Ratings & Reviews</h3>

            <p>
              Discover restaurants through customer feedback.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">🚴</div>

            <h3>Easy Delivery</h3>

            <p>
              Enjoy convenient food ordering from your home.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">🎁</div>

            <h3>Exciting Offers</h3>

            <p>
              Find special deals and offers on your favourite food.
            </p>

          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}
      <section className="home-cta">

        <div className="cta-content">

          <span>
            YOUR NEXT MEAL IS WAITING
          </span>

          <h2>
            Good Food Is Always
            <br />
            A Good Idea!
          </h2>

          <p>
            Explore delicious dishes and make every meal special.
          </p>

          <button
            onClick={() => window.location.href = "/veg"}
          >
            Discover Delicious Food →
          </button>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="home-footer">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">

            <h2 className="footer-logo">
              <span>🍴</span> BiteIn<span>.</span>
            </h2>

            <p>
              Discover great food. Explore restaurants.
              Enjoy every bite.
            </p>

            <h4>
              Every Bite Begins Here!
            </h4>

          </div>


          {/* EXPLORE LINKS */}
          <div className="footer-links">

            <h3>Explore</h3>

            <a href="/">Home</a>
            <a href="/veg">Veg Food</a>
            <a href="/nonveg">Non-Veg Food</a>
            <a href="/aboutus">About Us</a>

          </div>


          {/* SERVICES */}
          <div className="footer-links">

            <h3>Our Services</h3>

            <a href="/veg">Food Ordering</a>
            <a href="/nonveg">Food Categories</a>
            <a href="/cart">Shopping Cart</a>

          </div>

        </div>


        {/* COPYRIGHT */}
        <div className="footer-bottom">

          <p>
            © 2026 BiteIn Food Ordering Demo. All rights reserved.
          </p>

          <p>
            Made with ❤️ for food lovers
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;