import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 299,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b70?w=500"
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 399,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500"
  },
  {
    id: 3,
    name: "Aloe Vera",
    category: "Succulents",
    price: 199,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500"
  },
  {
    id: 4,
    name: "Monstera",
    category: "Indoor Plants",
    price: 499,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"
  },
  {
    id: 5,
    name: "Cactus",
    category: "Succulents",
    price: 149,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500"
  },
  {
    id: 6,
    name: "Areca Palm",
    category: "Outdoor Plants",
    price: 599,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500"
  }
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <section className="products-section" id="products">
      <h2>Our Beautiful Plants</h2>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>₹{product.price}</h4>

              <button onClick={() => dispatch(addItem(product))}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;