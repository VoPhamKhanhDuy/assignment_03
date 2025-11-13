import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductGrid.css";

// Import images from assets
import laptop1 from "../assets/laptop1.png";
import laptop2 from "../assets/laptop2.jpg";
import laptop3 from "../assets/laptop3.png";
import laptop4 from "../assets/laptop4.png";
import laptop5 from "../assets/laptop5.jpg";
import laptop6 from "../assets/laptop6.png";
import laptop7 from "../assets/laptop7.jpg";
import laptop8 from "../assets/laptop8.jpg";
import laptop9 from "../assets/laptop9.png";
import laptop10 from "../assets/laptop10.png";

// Image mapping
const imageMap = {
  "laptop1.png": laptop1,
  "laptop2.jpg": laptop2,
  "laptop3.png": laptop3,
  "laptop4.png": laptop4,
  "laptop5.jpg": laptop5,
  "laptop6.png": laptop6,
  "laptop7.jpg": laptop7,
  "laptop8.jpg": laptop8,
  "laptop9.png": laptop9,
  "laptop10.png": laptop10,
};

function ProductGrid({ products, onDeleteProduct }) {
  const navigate = useNavigate();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDeleteProduct(id);
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  if (products.length === 0) {
    return (
      <div className="grid-container">
        <div className="no-products">
          <h1>Product List</h1>
          <p>No products found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid-container">
      <h1 className="grid-title">Product List</h1>

      <div className="grid-nav-buttons">
        <button className="back-to-list-btn" onClick={() => navigate("/")}>
          Back to Table View
        </button>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img
                src={imageMap[product.image] || laptop1}
                alt={product.name}
              />
            </div>

            <div className="product-card-content">
              <h3 className="product-card-title">{product.name}</h3>
              <p className="product-card-description">{product.description}</p>

              <div className="product-card-pricing">
                <p className="original-price-card">{product.price} đ</p>
                <p className="current-price-card">{product.currentPrice} đ</p>
              </div>

              <button
                className="view-details-btn-card"
                onClick={() => handleViewDetails(product.id)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
