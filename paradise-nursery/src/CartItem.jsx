import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeItem, updateQuantity } from "./CartSlice.jsx";

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="section cart-section" id="cart">
      <div className="section-heading">
        <div>
          <div className="section-kicker">Your little green collection</div>
          <h2>Shopping cart</h2>
        </div>
        {items.length > 0 && <button className="text-button" onClick={() => dispatch(clearCart())}>Clear cart</button>}
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is waiting for a little green.</h3>
          <p>Add a plant you love and it will appear here.</p>
          <a className="button button-dark" href="#plants">Explore plants</a>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map(item => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
                <div className="cart-product">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} each</p>
                  <button className="remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                </div>
                <div className="quantity-control">
                  <button aria-label={`Decrease ${item.name}`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.name}`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>＋</button>
                </div>
                <strong className="line-total">₹{item.price * item.quantity}</strong>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h3>Order summary</h3>
            <div><span>Items ({items.reduce((sum, item) => sum + item.quantity, 0)})</span><span>₹{total}</span></div>
            <div><span>Delivery</span><span>Free</span></div>
            <hr />
            <div className="summary-total"><strong>Total</strong><strong>₹{total}</strong></div>
            <button className="button button-dark full-button" onClick={() => window.alert("Thank you for shopping with Paradise Nursery!")}>Proceed to checkout</button>
          </aside>
        </div>
      )}
    </section>
  );
}
