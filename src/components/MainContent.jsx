import React from "react";
import Cart from "./Cart";
import Product from "./Product";

import "../styles/MainContent.css";

const MainContent = ({
    products,
    wishlist,
    cart,
    loading,
    error,
    search,
    selectedCategory,
    handleCategoryChange,
    toggleWishlist,
    isInWishlist,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    getCartQuantity,
    cartTotal,
}) => {


    if (selectedCategory === "cart") {

        return (
            <Cart
                cart={cart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                cartTotal={cartTotal}
            />
        );

    }


    // =========================
    // CATEGORY NAME
    // =========================

    const getCategoryName = () => {

        switch (selectedCategory) {

            case "men's clothing":
                return "Men's Clothing";

            case "women's clothing":
                return "Women's Clothing";

            case "jewelery":
                return "Jewellery";

            case "electronics":
                return "Electronics";

            case "all":
                return "All Products";

            case "wishlist":
                return "My Wishlist";

            case "home":
                return "Popular Products";

            default:
                return "Products";

        }

    };


    // =========================
    // WISHLIST PAGE
    // =========================

    if (selectedCategory === "wishlist") {

        return (

            <section className="main-content">


                <div className="products-section wishlist-page">


                    <div className="section-heading">

                        <div>

                            <p>
                                Your Favorites
                            </p>

                            <h2>
                                My Wishlist
                            </h2>

                        </div>

                        <span className="product-count">

                            {wishlist.length} Products

                        </span>

                    </div>


                    {/* EMPTY WISHLIST */}

                    {wishlist.length === 0 && (

                        <div className="message empty-wishlist">

                            <div className="empty-heart">
                                ♡
                            </div>

                            <h3>
                                Your wishlist is empty
                            </h3>

                            <p>
                                Click the heart on a product
                                to add it to your wishlist.
                            </p>

                        </div>

                    )}


                    {/* WISHLIST PRODUCTS */}

                    {wishlist.length > 0 && (

                        <div className="product-grid">

                            {wishlist.map((product) => (

                                <Product
                                    key={product.id}
                                    product={product}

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
                                />

                            ))}

                        </div>

                    )}

                </div>

            </section>

        );

    }


    // =========================
    // NORMAL PAGE
    // =========================

    return (

        <section className="main-content">


            {/* HERO */}

            {selectedCategory === "home" && (

                <div className="hero">

                    <div className="hero-content">

                        <p className="hero-small-text">
                            Welcome to ShoppingMart
                        </p>

                        <h1>
                            Shop Smart.
                            <br />
                            Live Better.
                        </h1>

                        <p>
                            Discover amazing products
                            at the best prices.
                        </p>

                        <button
                            onClick={() =>
                                handleCategoryChange("all")
                            }
                        >
                            Shop Now
                        </button>

                    </div>


                    <div className="hero-image">
                        🛍️
                    </div>

                </div>

            )}


            {/* PRODUCTS */}

            <div
                className={`products-section ${selectedCategory !== "home"
                    ? "category-page"
                    : ""
                    }`}
            >


                <div className="section-heading">

                    <div>

                        <p>

                            {search
                                ? "Search Results"
                                : "ShoppingMart Collection"}

                        </p>

                        <h2>

                            {search
                                ? `Results for "${search}"`
                                : getCategoryName()}

                        </h2>

                    </div>


                    <span className="product-count">

                        {products.length} Products

                    </span>

                </div>


                {/* LOADING */}

                {loading && (

                    <div className="message">

                        <div className="loader"></div>

                        <p>
                            Loading products...
                        </p>

                    </div>

                )}


                {/* ERROR */}

                {!loading &&
                    error && (

                        <div className="message error-message">

                            <h3>
                                Oops!
                            </h3>

                            <p>
                                {error}
                            </p>

                        </div>

                    )}


                {/* NO RESULT */}

                {!loading &&
                    !error &&
                    products.length === 0 && (

                        <div className="message no-result">

                            <div>
                                🔍
                            </div>

                            <h3>
                                result not found
                            </h3>

                            <p>
                                We couldn't find any product
                                matching your search.
                            </p>

                        </div>

                    )}


                {/* PRODUCTS */}

                {!loading &&
                    !error &&
                    products.length > 0 && (

                        <div className="product-grid">

                            {products.map((product) => (

                                <Product
                                    key={product.id}
                                    product={product}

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
Add function for call Q
                                    decreaseQuantity={
                                        decreaseQuantity
                                    }

                                    getCartQuantity={
                                        getCartQuantity
                                    }
                                />

                            ))}

                        </div>

                    )}

            </div>

        </section>

    );

};

export default MainContent;