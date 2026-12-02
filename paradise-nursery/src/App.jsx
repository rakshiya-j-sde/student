import React, { useState } from "react";
import ProductList from "./ProductList.jsx";

export default function App() {

  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (

    <div className="app-container">

      {!showProductList ? (

        <div
          className="landing-page"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1600')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "white",
            padding: "30px"
          }}
        >

          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
            Welcome to Paradise Nursery
          </h1>

          <p style={{ fontSize: "20px", marginBottom: "30px" }}>
            Discover beautiful plants and bring nature into your home.
          </p>

          <button
            onClick={handleGetStartedClick}
            style={{
              padding: "15px 35px",
              fontSize: "18px",
              backgroundColor: "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Get Started
          </button>

        </div>

      ) : (

        <ProductList onHomeClick={handleHomeClick} />

      )}

    </div>

  );
}