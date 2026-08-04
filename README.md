file
🛍️ ShoppingMart

ShoppingMart is a responsive e-commerce frontend website built using React.js. The application provides a complete shopping experience where users can browse products, search products, filter products by category, manage their wishlist and cart, update product quantities, and place orders using different payment options.

🚀 Features
🏠 Responsive home page with hero section
🛍️ Dynamic product listing using the Fake Store API
🔎 Product search functionality
📂 Category-based product filtering
❤️ Add/remove products from wishlist
🛒 Add products to cart
➕➖ Increase and decrease product quantity
💰 Automatic cart subtotal calculation
🇮🇳 Product prices displayed in Indian Rupees
💳 Payment options:
Pay Online
Cash on Delivery
📦 Place Order functionality
📱 Fully responsive design for desktop, tablet and mobile
☰ Toggleable sidebar navigation
🖼️ Custom ShoppingMart logo
🔄 Dynamic UI updates using React state
⚛️ React Concepts Used

This project demonstrates several important React concepts:

Functional Components – Used to create reusable UI components.
JSX – Used to structure the application UI.
useState – Used for managing products, search, categories, wishlist, cart, quantities and payment selection.
useEffect – Used to fetch product data when the application loads.
Props – Used to pass data and functions between components.
Conditional Rendering – Used for displaying home, category, wishlist, cart and "Result not found" views.
Event Handling – Used for search, menu, wishlist, cart and quantity actions.
Lifting State Up – Shared cart and wishlist state is managed at the parent level and passed to child components.
Controlled Inputs – Used for the search bar and payment selection.
🔧 JavaScript Concepts Used

The project also uses modern JavaScript features such as:

map() – Render product and cart lists dynamically.
filter() – Filter products by category and search term.
find() – Find products already present in the cart.
some() – Check whether a product already exists in the wishlist.
reduce() – Calculate cart quantity and total price.
Spread operator (...) – Maintain and update arrays/objects immutably.
Arrow functions
Template literals
Destructuring
Ternary operators
🌐 API Integration

Product information is fetched from the Fake Store API:

https://fakestoreapi.com/products

The API provides information such as:

Product title
Product price
Product description
Product category
Product image
Product rating

The fetched data is stored in React state and dynamically displayed using reusable product cards.

🧩 Main Components
Header
 ├── Logo
 ├── Search Bar
 ├── Wishlist
 ├── Cart
 └── Menu Button

Sidebar
 ├── Home
 ├── All Products
 ├── Men
 ├── Women
 ├── Jewellery
 ├── Electronics
 ├── Wishlist
 └── Cart

MainContent
 ├── Hero Section
 └── Product Section

Product
 ├── Product Image
 ├── Product Details
 ├── Wishlist Button
 └── Cart / Quantity Controls

Cart
 ├── Cart Products
 ├── Quantity Controls
 ├── Subtotal
 ├── Payment Options
 └── Place Order

Footer
🔄 Application Flow
Fake Store API
      ↓
   useEffect()
      ↓
   products[]
      ↓
 Search / Category Filter
      ↓
  Product Cards
      ↓
 ┌───────────────┐
 ↓               ↓
Wishlist        Cart
                  ↓
             Quantity
                  ↓
              Subtotal
                  ↓
           Payment Method
                  ↓
             Place Order
💻 Technologies Used
React.js
JavaScript (ES6+)
HTML5
CSS3
Fake Store API
Vite (if used in the project)
📱 Responsive Design

ShoppingMart is designed to provide a consistent experience across different screen sizes using:

CSS Flexbox
CSS Grid
Media Queries
Responsive product cards
Responsive header and sidebar
Mobile-friendly navigation
🎯 Project Purpose

The main purpose of this project is to demonstrate how React can be used to build a real-world e-commerce interface using API data, reusable components and state management.

The project focuses on practicing React fundamentals while implementing practical features such as search, filtering, wishlist, cart management, quantity handling and order placement.
