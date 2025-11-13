import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import EditProduct from "./components/EditProduct";
import ProductGrid from "./components/ProductGrid";
import "./App.css";

// ProductList component with routing
function ProductList({ products, onDeleteProduct, onAddProduct, onResetData }) {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    currentPrice: "",
    image: "",
  });

  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now().toString(), // Use timestamp for unique ID
      ...formData,
    };
    onAddProduct(newProduct);
    showNotification("Product added successfully!");
    setFormData({
      name: "",
      description: "",
      price: "",
      currentPrice: "",
      image: "",
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDeleteProduct(id);
      showNotification("Product deleted successfully!", "info");
    }
  };

  const handleResetData = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all data to default? This will delete all your changes."
      )
    ) {
      onResetData();
      showNotification("Data reset to default successfully!", "info");
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="container">
      <h1>Product List</h1>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="action-buttons">
        <button
          className="add-product-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "Add New Product"}
        </button>
        <button className="reset-data-btn" onClick={handleResetData}>
          Reset Data
        </button>
        <button className="view-grid-btn" onClick={() => navigate("/grid")}>
          Home
        </button>
      </div>

      {showForm && (
        <div className="product-form">
          <h2>Add New Product</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Product Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="3"
              />
            </div>

            <div className="form-group">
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

            <div className="form-group">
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

            <div className="form-group">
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

            <button type="submit" className="submit-btn">
              Add Product
            </button>
          </form>
        </div>
      )}

      {/* Product Table */}
      <div className="product-table-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Current Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td>{index + 1}</td>
                <td>{product.name}</td>
                <td>{product.description}</td>
                <td>{product.price} đ</td>
                <td>{product.currentPrice} đ</td>
                <td>
                  <div className="table-actions">
                    <button
                      className="table-delete-btn"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="table-edit-btn"
                      onClick={() => handleEdit(product.id)}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from API and sync with localStorage
  useEffect(() => {
    // Check if we have products in localStorage
    const savedProducts = localStorage.getItem("products");

    if (savedProducts) {
      // Use saved products from localStorage
      try {
        const parsedProducts = JSON.parse(savedProducts);
        setProducts(parsedProducts);
        setLoading(false);
      } catch (err) {
        console.error("Error parsing saved products:", err);
        // If parsing fails, fetch from API
        fetchFromAPI();
      }
    } else {
      // Fetch from API for the first time
      fetchFromAPI();
    }
  }, []);

  // Function to fetch from API
  const fetchFromAPI = () => {
    fetch("/products.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        // Save to localStorage
        localStorage.setItem("products", JSON.stringify(data.products));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // Sync products to localStorage whenever they change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("products", JSON.stringify(products));
    }
  }, [products]);

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  };

  const handleResetData = () => {
    setLoading(true);
    // Clear localStorage
    localStorage.removeItem("products");
    // Fetch fresh data from API
    fetch("/products.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        localStorage.setItem("products", JSON.stringify(data.products));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="App">
        <div className="container">
          <h1>Product List</h1>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="container">
          <h1>Product List</h1>
          <div className="error-message">
            <p>Error: {error}</p>
            <p>Unable to fetch data from the API.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              <ProductList
                products={products}
                onAddProduct={handleAddProduct}
                onDeleteProduct={handleDeleteProduct}
                onResetData={handleResetData}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                products={products}
                onUpdateProduct={handleUpdateProduct}
              />
            }
          />
          <Route
            path="/edit/:id"
            element={
              <EditProduct
                products={products}
                onUpdateProduct={handleUpdateProduct}
              />
            }
          />
          <Route
            path="/grid"
            element={
              <ProductGrid
                products={products}
                onDeleteProduct={handleDeleteProduct}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
