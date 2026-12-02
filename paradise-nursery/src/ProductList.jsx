import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice.js";

const products = [
  { id: 1, name: "Snake Plant", category: "Indoor", price: 299, emoji: "🌿", description: "A hardy, sculptural favourite for bright or low-light rooms.", image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b70?w=700&q=80" },
  { id: 2, name: "Peace Lily", category: "Indoor", price: 399, emoji: "🤍", description: "Elegant green leaves with graceful white blooms.", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700&q=80" },
  { id: 3, name: "Aloe Vera", category: "Succulents", price: 199, emoji: "🌵", description: "A sunny-window companion that is easy to care for.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=80" },
  { id: 4, name: "Monstera", category: "Indoor", price: 549, emoji: "🍃", description: "Bold split leaves that bring a tropical feel indoors.", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&q=80" },
  { id: 5, name: "Golden Pothos", category: "Indoor", price: 249, emoji: "🌱", description: "Beautiful trailing foliage for shelves and hanging pots.", image: "https://images.unsplash.com/photo-1600411832986-5a4471b0b7a1?w=700&q=80" },
  { id: 6, name: "Jade Plant", category: "Succulents", price: 229, emoji: "🪴", description: "A compact succulent with plump, glossy leaves.", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700&q=80" }
];

export { products };

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <section className="section products" id="plants">
      <div className="section-heading">
        <div>
          <div className="section-kicker">Find your new favourite</div>
          <h2>Shop our plants</h2>
        </div>
        <p>Little green things. Big feel-good energy.</p>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                onError={event => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.parentElement.classList.add("image-fallback");
                }}
              />
              <span className="category-pill">{product.category}</span>
            </div>
            <div className="product-copy">
              <div className="product-title-row">
                <h3>{product.name}</h3>
                <strong>₹{product.price}</strong>
              </div>
              <p>{product.description}</p>
              <button className="button button-dark full-button" onClick={() => dispatch(addItem(product))}>
                Add to cart <span aria-hidden="true">＋</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
