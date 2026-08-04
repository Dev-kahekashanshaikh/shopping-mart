import React, { useEffect, useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

import "./App.css";

const App = () => {

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("home");

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [wishlist, setWishlist] = useState([]);

  const [cart, setCart] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =========================
  // FETCH PRODUCTS
  // =========================

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error(
            "Failed to fetch products"
          );
        }

        const data = await response.json();

        setProducts(data);

      } catch (err) {

        setError(
          "Something went wrong while loading products."
        );

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);


  // ==================================================
  // WISHLIST
  // ==================================================

  const toggleWishlist = (product) => {

    setWishlist((previousWishlist) => {

      const alreadyExists =
        previousWishlist.some(
          (item) => item.id === product.id
        );

      if (alreadyExists) {

        return previousWishlist.filter(
          (item) => item.id !== product.id
        );

      }

      return [
        ...previousWishlist,
        product
      ];

    });

  };


  const isInWishlist = (productId) => {

    return wishlist.some(
      (item) => item.id === productId
    );

  };


  // ==================================================
  // ADD TO CART
  // ==================================================

  const addToCart = (product) => {

    setCart((previousCart) => {

      const existingProduct =
        previousCart.find(
          (item) => item.id === product.id
        );

      // If product already exists
      // increase quantity

      if (existingProduct) {

        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1
              }
            : item
        );

      }

      // New product

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1
        }
      ];

    });

  };


  // ==================================================
  // INCREASE CART QUANTITY
  // ==================================================

  const increaseQuantity = (productId) => {

    setCart((previousCart) => {

      return previousCart.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity:
                item.quantity + 1
            }
          : item
      );

    });

  };


  // ==================================================
  // DECREASE CART QUANTITY
  // ==================================================

  const decreaseQuantity = (productId) => {

    setCart((previousCart) => {

      return previousCart
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity:
                  item.quantity - 1
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        );

    });

  };


  // ==================================================
  // GET PRODUCT QUANTITY
  // ==================================================

  const getCartQuantity = (productId) => {

    const item = cart.find(
      (product) =>
        product.id === productId
    );

    return item
      ? item.quantity
      : 0;

  };


  // ==================================================
  // CART COUNT
  // ==================================================

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );


  // ==================================================
  // CART TOTAL
  // ==================================================

  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      item.price *
        item.quantity *
        85,
    0
  );


  // ==================================================
  // CATEGORY FILTER
  // ==================================================

  const categoryProducts =
    selectedCategory === "home" ||
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) =>
            product.category ===
            selectedCategory
        );


  // ==================================================
  // SEARCH
  // ==================================================

  const filteredProducts =
    categoryProducts.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );


  // ==================================================
  // CATEGORY CHANGE
  // ==================================================

  const handleCategoryChange = (category) => {

    setSelectedCategory(category);

    setSearch("");

    setSidebarOpen(false);

  };


  // ==================================================
  // HOME
  // ==================================================

  const handleHome = () => {

    setSelectedCategory("home");

    setSearch("");

    setSidebarOpen(false);

  };


  // ==================================================
  // WISHLIST PAGE
  // ==================================================

  const handleWishlist = () => {

    setSelectedCategory("wishlist");

    setSearch("");

    setSidebarOpen(false);

  };


  // ==================================================
  // CART PAGE
  // ==================================================

  const handleCart = () => {

    setSelectedCategory("cart");

    setSearch("");

    setSidebarOpen(false);

  };


  // ==================================================
  // SIDEBAR
  // ==================================================

  const toggleSidebar = () => {

    setSidebarOpen(
      (previous) => !previous
    );

  };


  return (

    <div className="app">

      <Header
        search={search}
        setSearch={setSearch}
        toggleSidebar={toggleSidebar}
        handleHome={handleHome}
        handleWishlist={handleWishlist}
        handleCart={handleCart}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
      />


      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        selectedCategory={selectedCategory}
        handleCategoryChange={
          handleCategoryChange
        }
        handleHome={handleHome}
        handleWishlist={handleWishlist}
        handleCart={handleCart}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
      />


      <main className="main-wrapper">

        <MainContent
          products={filteredProducts}

          wishlist={wishlist}

          cart={cart}

          loading={loading}

          error={error}

          search={search}

          selectedCategory={
            selectedCategory
          }

          handleCategoryChange={
            handleCategoryChange
          }

          handleHome={handleHome}

          toggleWishlist={
            toggleWishlist
          }

          isInWishlist={
            isInWishlist
          }

          addToCart={
            addToCart
          }

          increaseQuantity={
            increaseQuantity
          }

          decreaseQuantity={
            decreaseQuantity
          }

          getCartQuantity={
            getCartQuantity
          }

          cartCount={cartCount}

          cartTotal={cartTotal}

        />

      </main>


      <Footer />

    </div>

  );

};

export default App;