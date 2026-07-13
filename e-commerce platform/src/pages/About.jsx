import "./About.css";

function About() {
  return (
    <div className="about">

      {/* Hero Section */}

      <section className="about-hero">

        <h1>About SHOP ME</h1>

        <p>
          Your Trusted Online Shopping Destination
        </p>

      </section>

      {/* About */}

      <section className="about-content">

        <div className="about-text">

          <h2>Who We Are</h2>

          <p>
            SHOP ME is a modern online shopping platform offering
            Electronics, Fashion, Shoes, Watches, Beauty Products
            and Home Essentials at affordable prices.
          </p>

          <p>
            Our goal is to provide quality products,
            secure payments and fast delivery with
            excellent customer service.
          </p>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
            alt="About"
          />

        </div>

      </section>

      {/* Mission */}

      <section className="mission">

        <h2>Our Mission</h2>

        <div className="mission-grid">

          <div className="mission-card">
            📦
            <h3>Quality Products</h3>
            <p>Only trusted brands and premium quality products.</p>
          </div>

          <div className="mission-card">
            🚚
            <h3>Fast Delivery</h3>
            <p>Quick and safe delivery across India.</p>
          </div>

          <div className="mission-card">
            💳
            <h3>Secure Payment</h3>
            <p>100% secure online payment system.</p>
          </div>

          <div className="mission-card">
            ❤️
            <h3>Customer First</h3>
            <p>Your satisfaction is our top priority.</p>
          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat-box">
          <h1>10K+</h1>
          <p>Happy Customers</p>
        </div>

        <div className="stat-box">
          <h1>500+</h1>
          <p>Products</p>
        </div>

        <div className="stat-box">
          <h1>50+</h1>
          <p>Brands</p>
        </div>

        <div className="stat-box">
          <h1>4.9★</h1>
          <p>Customer Rating</p>
        </div>

      </section>

    </div>
  );
}

export default About;