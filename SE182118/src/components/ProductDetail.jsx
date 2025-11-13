import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetail.css";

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

function ProductDetail({ products, onUpdateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find product by ID
    const foundProduct = products.find((p) => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setLoading(false);
  }, [id, products]);

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  const handleBackHome = () => {
    navigate("/");
  };

  const calculateDiscount = () => {
    if (!product) return 0;
    const originalPrice = parseFloat(product.price.replace(/\./g, ""));
    const currentPrice = parseFloat(product.currentPrice.replace(/\./g, ""));
    const discount = ((originalPrice - currentPrice) / originalPrice) * 100;
    return Math.round(discount);
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container">
        <h1>Product Not Found</h1>
        <button className="back-home-btn" onClick={handleBackHome}>
          Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <h1 className="product-detail-title">{product.name}</h1>

        <div className="product-detail-image">
          <img src={imageMap[product.image] || laptop1} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <p className="product-detail-description">{product.description}</p>

          <div className="product-detail-pricing">
            <p className="detail-label">
              Price: <span className="detail-price">{product.price} đ</span>
            </p>
            <p className="detail-label">
              Current Price:{" "}
              <span className="detail-current-price">
                {product.currentPrice} đ
              </span>
            </p>
            <p className="detail-label">
              Discount:{" "}
              <span className="detail-discount">{calculateDiscount()} %</span>
            </p>
          </div>

          <div className="product-detail-actions">
            <button className="back-home-btn" onClick={handleBackHome}>
              Back Home
            </button>
            <button className="edit-btn" onClick={handleEdit}>
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
