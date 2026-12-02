import React from "react";
import { useSelector } from "react-redux";
import AboutUs from "./AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import CartItem from "./CartItem.jsx";

export default function App() {
  const count = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <div className="site-shell">
      <div className="announcement">A little more green, a little more joy. Free delivery on every order.</div>
      <header className="site-header">
        <a className="brand" href="#home"><span className="brand-mark">✿</span><span>paradise<span className="brand-light"> nursery</span></span></a>
        <nav className="main-nav">
          <a href="#home">Home</a>
          <a href="#about">Our story</a>
          <a href="#plants">Shop plants</a>
        </nav>
        <a className="cart-link" href="#cart">Cart <span>{count}</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-kicker">GROW SOMETHING GOOD</div>
            <h1>Bring the<br /><em>outside</em> in.</h1>
            <p>Thoughtful plants for happier homes, calmer corners and everyday moments of green.</p>
            <a href="#plants" className="button button-light">Explore the collection <span>→</span></a>
          </div>
          <div className="hero-note"><span>01 / 06</span><span>MAKE ROOM FOR NATURE</span></div>
        </section>

        <div className="benefit-strip">
          <span>✦ Easy-care favourites</span><span>✦ Plants for every space</span><span>✦ Packed with care</span>
        </div>
        <AboutUs />
        <ProductList />
        <CartItem />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">✿</span><span>paradise<span className="brand-light"> nursery</span></span></a>
        <p>Grow a little happiness every day.</p>
        <span>© 2026 Paradise Nursery</span>
      </footer>
    </div>
  );
}
