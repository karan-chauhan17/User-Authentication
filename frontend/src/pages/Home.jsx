import React from 'react';
import { Link } from 'react-router-dom';
import { Gem, ShieldCheck, Truck } from 'lucide-react';

const Home = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Elegance Defined</h1>
          <p>Discover our exclusive collection of fine jewelry, crafted with precision and passion for the modern aesthete.</p>
          <Link to="/signup" className="btn btn-gold">
            Shop the Collection
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Gem size={32} />
            </div>
            <h3>Premium Materials</h3>
            <p className="mt-4 text-muted">Sourced ethically from the finest mines, ensuring clarity and brilliance in every piece.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck size={32} />
            </div>
            <h3>Lifetime Warranty</h3>
            <p className="mt-4 text-muted">Every piece of our jewelry comes with a lifetime guarantee of quality and craftsmanship.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Truck size={32} />
            </div>
            <h3>Secure Insured Shipping</h3>
            <p className="mt-4 text-muted">Fully insured, discreet global shipping directly to your doorstep.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
