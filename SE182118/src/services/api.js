/**
 * API Service for Product Management
 * This service handles all API operations including:
 * - Fetching products from JSON file
 * - CRUD operations with localStorage persistence
 * - Data synchronization
 */

const STORAGE_KEY = "products";
const API_URL = "/products.json";

class ProductAPI {
  /**
   * Fetch products from API or localStorage
   * @returns {Promise<Array>} Array of products
   */
  static async getProducts() {
    try {
      // Check localStorage first
      const savedProducts = localStorage.getItem(STORAGE_KEY);

      if (savedProducts) {
        return JSON.parse(savedProducts);
      }

      // Fetch from API if no saved data
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const products = data.products || [];

      // Save to localStorage
      this.saveProducts(products);

      return products;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw new Error("Failed to fetch products from API");
    }
  }

  /**
   * Get a single product by ID
   * @param {string} id - Product ID
   * @returns {Promise<Object|null>} Product object or null
   */
  static async getProductById(id) {
    try {
      const products = await this.getProducts();
      return products.find((product) => product.id === id) || null;
    } catch (error) {
      console.error("Error getting product by ID:", error);
      throw error;
    }
  }

  /**
   * Add a new product
   * @param {Object} productData - Product data
   * @returns {Promise<Object>} Created product
   */
  static async addProduct(productData) {
    try {
      const products = await this.getProducts();

      const newProduct = {
        id: Date.now().toString(),
        ...productData,
        createdAt: new Date().toISOString(),
      };

      const updatedProducts = [...products, newProduct];
      this.saveProducts(updatedProducts);

      return newProduct;
    } catch (error) {
      console.error("Error adding product:", error);
      throw new Error("Failed to add product");
    }
  }

  /**
   * Update an existing product
   * @param {string} id - Product ID
   * @param {Object} productData - Updated product data
   * @returns {Promise<Object>} Updated product
   */
  static async updateProduct(id, productData) {
    try {
      const products = await this.getProducts();

      const index = products.findIndex((product) => product.id === id);

      if (index === -1) {
        throw new Error("Product not found");
      }

      const updatedProduct = {
        ...products[index],
        ...productData,
        updatedAt: new Date().toISOString(),
      };

      products[index] = updatedProduct;
      this.saveProducts(products);

      return updatedProduct;
    } catch (error) {
      console.error("Error updating product:", error);
      throw new Error("Failed to update product");
    }
  }

  /**
   * Delete a product
   * @param {string} id - Product ID
   * @returns {Promise<boolean>} Success status
   */
  static async deleteProduct(id) {
    try {
      const products = await this.getProducts();
      const filteredProducts = products.filter((product) => product.id !== id);

      if (filteredProducts.length === products.length) {
        throw new Error("Product not found");
      }

      this.saveProducts(filteredProducts);
      return true;
    } catch (error) {
      console.error("Error deleting product:", error);
      throw new Error("Failed to delete product");
    }
  }

  /**
   * Reset data to original API data
   * @returns {Promise<Array>} Fresh products from API
   */
  static async resetData() {
    try {
      // Clear localStorage
      localStorage.removeItem(STORAGE_KEY);

      // Fetch fresh data from API
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const products = data.products || [];

      // Save to localStorage
      this.saveProducts(products);

      return products;
    } catch (error) {
      console.error("Error resetting data:", error);
      throw new Error("Failed to reset data");
    }
  }

  /**
   * Save products to localStorage
   * @param {Array} products - Array of products
   */
  static saveProducts(products) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      throw new Error("Failed to save products");
    }
  }

  /**
   * Search products by name or description
   * @param {string} query - Search query
   * @returns {Promise<Array>} Filtered products
   */
  static async searchProducts(query) {
    try {
      const products = await this.getProducts();
      const lowerQuery = query.toLowerCase();

      return products.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerQuery) ||
          product.description.toLowerCase().includes(lowerQuery)
      );
    } catch (error) {
      console.error("Error searching products:", error);
      throw new Error("Failed to search products");
    }
  }

  /**
   * Get products count
   * @returns {Promise<number>} Number of products
   */
  static async getProductsCount() {
    try {
      const products = await this.getProducts();
      return products.length;
    } catch (error) {
      console.error("Error getting products count:", error);
      return 0;
    }
  }

  /**
   * Check if localStorage is available
   * @returns {boolean} Storage availability
   */
  static isStorageAvailable() {
    try {
      const test = "__storage_test__";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default ProductAPI;
