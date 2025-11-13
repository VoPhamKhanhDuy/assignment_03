import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EditProduct.css";

function EditProduct({ products, onUpdateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    currentPrice: "",
    image: "",
  });

  useEffect(() => {
    // Find product by ID
    const foundProduct = products.find((p) => p.id === id);
    if (foundProduct) {
      setFormData({
        name: foundProduct.name,
        description: foundProduct.description,
        price: foundProduct.price,
        currentPrice: foundProduct.currentPrice,
        image: foundProduct.image,
      });
    } else {
      setError("Product not found");
    }
    setLoading(false);
  }, [id, products]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      // Update product
      const updatedProduct = {
        id: id,
        ...formData,
      };

      onUpdateProduct(updatedProduct);

      // Navigate back to detail page
      navigate(`/product/${id}`);
    } catch (err) {
      setError("Failed to update product. Please try again.");
    }
  };

  const handleBackHome = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div className="edit-product-container">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="edit-product-container">
        <div className="error-box">
          <h1>Error</h1>
          <p>{error}</p>
          <button className="back-home-btn" onClick={handleBackHome}>
            Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-product-container">
      <div className="edit-product-card">
        <h1 className="edit-product-title">Edit Product</h1>

        <form onSubmit={handleSubmit} className="edit-product-form">
          <div className="edit-form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="edit-form-group">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows="4"
            />
          </div>

          <div className="edit-form-group">
            <label htmlFor="price">Price:</label>
            <input
              type="text"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
              placeholder="e.g., 25.990.000"
            />
          </div>

          <div className="edit-form-group">
            <label htmlFor="currentPrice">Current Price:</label>
            <input
              type="text"
              id="currentPrice"
              name="currentPrice"
              value={formData.currentPrice}
              onChange={handleInputChange}
              required
              placeholder="e.g., 20.990.000"
            />
          </div>

          <div className="edit-form-group">
            <label htmlFor="image">Image:</label>
            <input
              type="text"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              required
              placeholder="e.g., laptop1.png"
            />
          </div>

          <div className="edit-form-actions">
            <button
              type="button"
              className="back-home-btn"
              onClick={handleBackHome}
            >
              Back Home
            </button>
            <button type="submit" className="save-product-btn">
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;
