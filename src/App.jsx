import React from 'react';
const apps = [
  { name: "PDF Toolkit", description: "Manage, convert and organize PDF files.", category: "Productivity", price: "€20" },
  { name: "Image Studio", description: "Resize, compress and edit images.", category: "Design", price: "€20" },
  { name: "Text Assistant", description: "Format, clean and improve your text.", category: "Writing", price: "€20" },
  { name: "Budget Planner", description: "Organize your money and expenses.", category: "Finance", price: "€20" },
  { name: "SEO Checker", description: "Analyze and improve your website.", category: "Marketing", price: "€20" },
  { name: "Time Tracker", description: "Track tasks and manage your time.", category: "Productivity", price: "€20" }
];

export default function App() {
  return (
    <>
      <header className="header">
        <div className="logo">APP MARKET</div>
        <nav>
          <a href="#apps">Explore apps</a>
          <a href="#pricing">Pricing</a>
          <a href="#login">Log in</a>
        </nav>
      </header>

      <section className="hero">
        <span className="eyebrow">YOUR DIGITAL TOOLBOX</span>
        <h1>Small apps.<br />Big possibilities.</h1>
        <p>Discover simple, powerful tools designed to make everyday work easier.</p>
        <a className="primary-button" href="#apps">Explore all apps</a>
      </section>

      <section className="apps-section" id="apps">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>Explore our apps</h2>
          </div>
          <span>6 apps available</span>
        </div>

        <div className="app-grid">
          {apps.map((app) => (
            <article className="app-card" key={app.name}>
              <div className="app-icon">✦</div>
              <span className="category">{app.category}</span>
              <h3>{app.name}</h3>
              <p>{app.description}</p>
              <div className="card-bottom">
                <strong>{app.price}</strong>
                <button>View app →</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing" id="pricing">
        <span className="eyebrow">SIMPLE PRICING</span>
        <h2>Choose how you access our tools.</h2>
        <div className="pricing-grid">
          <article>
            <h3>Single app</h3>
            <strong>€20</strong>
            <p>Lifetime access to one app.</p>
          </article>
          <article>
            <h3>All access</h3>
            <strong>€9.99/month</strong>
            <p>Access to the entire app collection while subscribed.</p>
          </article>
          <article>
            <h3>Complete bundle</h3>
            <strong>€99</strong>
            <p>Lifetime access to the full collection.</p>
          </article>
        </div>
      </section>

      <footer>
        <strong>APP MARKET</strong>
        <p>Useful tools for everyday life.</p>
        <span>© 2026 All rights reserved.</span>
      </footer>
    </>
  );
}
