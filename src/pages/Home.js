import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <h2>Empowering Farmers with Smart Technology</h2>
        <p>
          KrishiMitra helps farmers with timely weather alerts, useful government
          schemes, and better access to market information.
        </p>
        <Link to="/login" className="primary-btn link-btn">
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default Home;
