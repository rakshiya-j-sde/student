
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice.jsx";
import CartItem from "./CartItem.jsx";

// Fallback image used if an individual plant image fails to load
const fallbackImage =
  "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=80";

// Three categories with six unique plants each
export const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        image: fallbackImage,
        cost: 299
      },
      {
        id: 2,
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700&q=80",
        cost: 399
      },
      {
        id: 3,
        name: "Spider Plant",
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=700&q=80",
        cost: 249
      },
      {
        id: 4,
        name: "Areca Palm",
        image: "https://images.unsplash.com/photo-1597055181300-7a7b2e6c2f4d?w=700&q=80",
        cost: 499
      },
      {
        id: 5,
        name: "Rubber Plant",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=80",
        cost: 449
      },
      {
        id: 6,
        name: "Boston Fern",
        image: "https://images.unsplash.com/photo-1597055181449-1a6b7f8f5e5d?w=700&q=80",
        cost: 349
      }
    ]
  },

  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        id: 7,
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=700&q=80",
        cost: 299
      },
      {
        id: 8,
        name: "Jasmine",
        image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700&q=80",
        cost: 249
      },
      {
        id: 9,
        name: "Rosemary",
        image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=700&q=80",
        cost: 199
      },
      {
        id: 10,
        name: "Mint",
        image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=700&q=80",
        cost: 149
      },
      {
        id: 11,
        name: "Gardenia",
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=700&q=80",
        cost: 399
      },
      {
        id: 12,
        name: "Lemon Balm",
        image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=700&q=80",
        cost: 179
      }
    ]
  },

  {
    category: "Low Maintenance Plants",
    plants: [
      {
        id: 13,
        name: "Aloe Vera",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=80",
        cost: 199
      },
      {
        id: 14,
        name: "ZZ Plant",
        image: "https://images.unsplash.com/photo-1632207691143-643e2e4a5a3a?w=700&q=80",
        cost: 499
      },
      {
        id: 15,
        name: "Jade Plant",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700&q=80",
        cost: 229
      },
      {
        id: 16,
        name: "Golden Pothos",
        image: "https://images.unsplash.com/photo-1600411832986-5a4471b0b7a1?w=700&q=80",
        cost: 249
      },
      {
        id: 17,
        name: "Cactus",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&q=80",
        cost: 159
      },
      {
        id: 18,
        name: "Monstera",
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&q=80",
        cost: 549
      }
    ]
  }
];

export default function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);

  const [showCart, setShowCart] = useState(false);

  // Calculate total cart quantity
  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const totalQuantity = calculateTotalQuantity();

  // Add plant to Redux cart
  const handleAddToCart = (plant) => {
    dispatch(
      addItem({
        ...plant,
        price: plant.cost
      })
    );
  };

  // Navigate to Home
  const handleHomeClick = () => {
    if (onHomeClick) {
      onHomeClick();
    }
  };

  // Navigate to Plants
  const handlePlantsClick = () => {
    setShowCart(false);
  };

  // Navigate to Cart
  const handleCartClick = () => {
    setShowCart(true);
  };

  return (
    <div className="shopping-app">

      {/* NAVBAR - Visible on both Plants and Cart pages */}
      <nav className="navbar">

        <button
          className="nav-logo"
          onClick={handleHomeClick}
        >
          Paradise Nursery
        </button>

        <div className="nav-links">

          <button onClick={handleHomeClick}>
            Home
          </button>

          <button onClick={handlePlantsClick}>
            Plants
          </button>

          <button onClick={handleCartClick}>
            🛒 Cart

            <span
              className="cart_quantity_count"
              id="cart_quantity_count"
            >
              {totalQuantity}
            </span>

          </button>

        </div>
      </nav>

      {/* PLANTS PAGE */}
      {!showCart ? (

        <section className="section products" id="plants">

          <div className="section-heading">

            <div>
              <div className="section-kicker">
                Find your new favourite
              </div>

              <h2>Shop Our Plants</h2>
            </div>

            <p>
              Little green things. Big feel-good energy.
            </p>

          </div>

          {/* Display all plant categories */}
          {plantsArray.map((category) => (

            <div
              className="plant-category"
              key={category.category}
            >

              <h2 className="category-heading">
                {category.category}
              </h2>

              <div className="product-grid product-list">

                {/* Display individual plants */}
                {category.plants.map((plant) => {

                  // Check whether plant is already in cart
                  const addedToCart = cartItems.some(
                    (item) => item.id === plant.id
                  );

                  return (

                    <article
                      className="product-card"
                      key={plant.id}
                    >

                      <div className="product-image-wrap">

                        <img
                          src={plant.image}
                          alt={plant.name}
                          onError={(event) => {
                            if (
                              event.currentTarget.src !== fallbackImage
                            ) {
                              event.currentTarget.src = fallbackImage;
                            }
                          }}
                        />

                        <span className="category-pill">
                          {category.category}
                        </span>

                      </div>

                      <div className="product-copy">

                        <div className="product-title-row">

                          <h3>{plant.name}</h3>

                          <strong>
                            ₹{plant.cost}
                          </strong>

                        </div>

                        <button
                          className="button button-dark full-button"
                          onClick={() => handleAddToCart(plant)}
                          disabled={addedToCart}
                        >

                          {addedToCart
                            ? "Added to Cart"
                            : "Add to Cart"}

                        </button>

                      </div>

                    </article>

                  );

                })}

              </div>

            </div>

          ))}

        </section>

      ) : (

        /* SHOPPING CART PAGE */
        <CartItem />

      )}

    </div>
  );
}
