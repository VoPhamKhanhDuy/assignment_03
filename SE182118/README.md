# FER202 Assignment 3 - Product List Application

## Student Information

- **Student Code**: SE182118
- **Assignment**: Building a ReactJS Product List Application

## Project Description

This is a ReactJS application that displays a product list with full CRUD functionality (Create, Read, Delete). The application fetches product data from a local JSON API and allows users to:

- View all products in a responsive grid layout
- Add new products using a form
- Delete products with confirmation
- Handle API errors gracefully

## Features Implemented

### Activity 1: Display Product List from API (3 points)

✅ Created `ProductList` component that fetches data from API  
✅ Used `fetch` API to retrieve product data from `/products.json`  
✅ Displayed product list with proper formatting  
✅ Handled loading states  
✅ Implemented error handling for API failures  
✅ Stored data in component state using `useState` hook  
✅ Used `useEffect` hook for data fetching

### Activity 2: Add and Delete Products (3 points)

✅ Created form to add new products with fields:

- Product Name
- Description
- Price
- Current Price
- Image URL  
  ✅ Implemented form submission handler  
  ✅ Added new products to the state  
  ✅ Implemented delete functionality with confirmation  
  ✅ Updated component state after deletion

## Technologies Used

- **React 19.1.1** - UI Framework
- **Vite 7.1.2** - Build Tool
- **CSS3** - Styling
- **Fetch API** - Data Fetching

## Project Structure

```
SE182118/
├── public/
│   └── products.json          # Product data API
├── src/
│   ├── components/
│   │   ├── ProductList.jsx    # Main product list component
│   │   └── ProductList.css    # Component styles
│   ├── App.jsx                # Root component
│   ├── App.css               # App styles
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Steps to Run

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

3. **Open Browser**

   - Navigate to `http://localhost:5173/`
   - The application should now be running

4. **Build for Production**

   ```bash
   npm run build
   ```

5. **Preview Production Build**
   ```bash
   npm run preview
   ```

## How to Use

### View Products

- The product list is displayed automatically when the page loads
- Products are shown in a responsive grid layout
- Each product card shows:
  - Product image
  - Product name
  - Description
  - Original price (strikethrough)
  - Current price (discounted)
  - Action buttons

### Add a New Product

1. Click the **"Add New Product"** button at the top
2. Fill in all required fields:
   - Product Name
   - Description
   - Price (e.g., "25.990.000")
   - Current Price (e.g., "20.990.000")
   - Image filename (e.g., "laptop11.png")
3. Click **"Add Product"** to submit
4. The new product will appear in the list immediately

### Delete a Product

1. Click the **"Delete"** button on any product card
2. Confirm the deletion in the popup dialog
3. The product will be removed from the list

### Error Handling

- If the API fails to load, an error message is displayed
- Loading state is shown while fetching data
- If no products are found, a "No products found" message appears

## Best Practices Implemented

✅ Functional components with React Hooks  
✅ Proper state management with `useState`  
✅ Side effects handled with `useEffect`  
✅ Component-based architecture  
✅ Responsive design for mobile and desktop  
✅ Error handling and loading states  
✅ Form validation  
✅ User confirmation for destructive actions  
✅ Clean and maintainable code structure  
✅ CSS modules for component styling

## API Structure

The application uses a local JSON file (`/public/products.json`) that contains an array of product objects:

```json
{
  "products": [
    {
      "id": "1",
      "name": "Product Name",
      "description": "Product description",
      "price": "25.990.000",
      "currentPrice": "20.990.000",
      "image": "laptop1.png"
    }
  ]
}
```

## Screenshots

The application displays:

- A clean header with "Product List" title
- "Add New Product" button
- Product grid with responsive cards
- Each card showing product details and action buttons
- Form modal for adding new products

## Notes

- Images are loaded from the public folder
- If an image fails to load, a placeholder image is shown
- All prices are displayed in Vietnamese Dong (đ)
- The application is fully responsive and works on all screen sizes

## Grade Requirements

This project fulfills all requirements for Assignment 3:

- ✅ Activity 1 (3 points): Product list display from API
- ✅ Activity 2 (3 points): Add and delete functionality
- ✅ Proper component structure
- ✅ Error handling
- ✅ Best practices followed

---

**Submitted by**: SE182118  
**Course**: FER202  
**Assignment**: 3

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
