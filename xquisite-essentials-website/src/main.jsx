import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, CheckCircle2, ChefHat, Instagram, Mail, PackageCheck, ShieldCheck, Sparkles, Star } from 'lucide-react';
import './styles.css';

import logoFull from './assets/logo-full.png';
import logoXE from './assets/logo-xe.png';
import product1 from './assets/product-1.jpg';
import product2 from './assets/product-2.jpg';
import product3 from './assets/product-3.jpg';
import product4 from './assets/product-4.jpg';

const SHOP_URL = '#';
const INSTAGRAM_URL = '#';
const CONTACT_EMAIL = 'mailto:xquisiteessentials@example.com';

function App() {
  const features = [
    ['15° and 20° angle guides', 'Helps keep the blade at a steady sharpening angle for different kitchen knife styles.'],
    ['Easy rolling motion', 'A simple back-and-forth sharpening experience made for everyday home kitchens.'],
    ['Premium wood finish', 'A clean, gift-ready design that looks great on the counter or stored in the box.'],
  ];

  const gallery = [product1, product2, product3, product4];

  return (
    <main>
      <section className="hero">
        <nav className="nav container">
          <a className="brand" href="#top" aria-label="Xquisite Essentials Home">
            <img src={logoXE} alt="XE logo" />
            <span>Xquisite Essentials</span>
          </a>
          <div className="nav-links">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#gallery">Gallery</a>
          </div>
          <a className="button button-dark" href={SHOP_URL}>Shop Now</a>
        </nav>

        <div className="container hero-grid" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={16} /> Premium kitchen essential</p>
            <h1>Sharper knives. Cleaner cuts. Better cooking.</h1>
            <p className="lead">Xquisite Essentials brings a beautiful rolling knife sharpener to your kitchen, designed to make sharpening simple, steady, and satisfying.</p>
            <div className="hero-actions">
              <a className="button button-orange" href={SHOP_URL}>Shop Knife Sharpener <ArrowRight size={18} /></a>
              <a className="button button-light" href="#gallery">View Product Photos</a>
            </div>
            <div className="trust-row">
              <span><Star size={18} /> Gift-ready presentation</span>
              <span><CheckCircle2 size={18} /> Easy to use at home</span>
            </div>
          </div>

          <div className="hero-card">
            <img className="hero-logo" src={logoFull} alt="Xquisite Essentials logo" />
            <img className="hero-product" src={product1} alt="Xquisite Essentials rolling knife sharpener set" />
          </div>
        </div>
      </section>

      <section className="section" id="product">
        <div className="container split">
          <div className="product-photo-card">
            <img src={product2} alt="Rolling knife sharpener with angle guides" />
          </div>
          <div>
            <p className="eyebrow dark"><ChefHat size={16} /> Rolling knife sharpener</p>
            <h2>A sharp upgrade for every home kitchen.</h2>
            <p className="body-text">Dull knives make prep harder and less precise. This rolling sharpener helps restore a cleaner edge using a smooth rolling motion and included angle guides.</p>
            <div className="benefit-list">
              <div><ShieldCheck /> <span>Controlled sharpening angle with 15° and 20° guides</span></div>
              <div><PackageCheck /> <span>Premium packaging that makes it easy to gift</span></div>
              <div><CheckCircle2 /> <span>Compact, attractive, and simple to store</span></div>
            </div>
            <a className="button button-orange" href={SHOP_URL}>Buy Now</a>
          </div>
        </div>
      </section>

      <section className="section soft" id="features">
        <div className="container center">
          <p className="eyebrow dark">Features</p>
          <h2>Designed for simple sharpening</h2>
          <div className="feature-grid">
            {features.map(([title, text]) => (
              <article className="feature-card" key={title}>
                <div className="icon-dot"><Star size={20} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Gallery</p>
              <h2>See the product</h2>
            </div>
            <p>Use these photos to show customers the packaging, wood finish, and included sharpening guides.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((photo, index) => (
              <img key={photo} src={photo} alt={`Xquisite Essentials product photo ${index + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="container cta-box">
          <div>
            <p className="eyebrow orange">Xquisite Essentials</p>
            <h2>Bring a sharper edge to your kitchen.</h2>
            <p>Replace the button links with your Shopify, Amazon, TikTok Shop, Etsy, or checkout link when ready.</p>
          </div>
          <div className="cta-actions">
            <a className="button button-orange" href={SHOP_URL}>Shop Now</a>
            <a className="button button-outline" href={INSTAGRAM_URL}><Instagram size={18} /> Instagram</a>
            <a className="button button-outline" href={CONTACT_EMAIL}><Mail size={18} /> Contact</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <span>© 2026 Xquisite Essentials. All rights reserved.</span>
          <span>Rolling Knife Sharpener</span>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
