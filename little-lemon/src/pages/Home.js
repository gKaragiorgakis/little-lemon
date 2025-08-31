import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link to="/reserve" className="reserve-btn">
            Reserve a Table
          </Link>
        </div>
        <div className="hero-image">
          <img src="/images/hero.jpg" alt="Restaurant" />
        </div>
      </header>

      <section className="highlights">
        <div className="highlights-header">
          <h3>Specials</h3>
          <button className="menu-btn">Online Menu</button>
        </div>
        <div className="cards">
          <div className="card">
            <img src="/images/greek-salad.jpg" alt="Greek Salad" />
            <h4>Greek Salad</h4>
            <p>Crispy lettuce, peppers, olives, and feta cheese.</p>
          </div>
          <div className="card">
            <img src="/images/bruschetta.jpg" alt="Bruschetta" />
            <h4>Bruschetta</h4>
            <p>Grilled bread with garlic, salt, and olive oil.</p>
          </div>
          <div className="card">
            <img src="/images/grilled-fish.jpg" alt="Grilled Fish" />
            <h4>Grilled Fish</h4>
            <p>Perfectly grilled fish with herbs and lemon.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
