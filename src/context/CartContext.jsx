"use client"
import React, { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const addToCart = async (product, count) => {
    // const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let updatedCart = [...cart];
    const isInProduct = updatedCart.find((item) => item._id === product._id);
    if (isInProduct) {
      isInProduct.count += count
    } else {
      const cartItem = {
        _id: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        details: product.details,
        count,
      };
      updatedCart.push(cartItem);
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    toast.success("محصول به سبد خرید اضافه شد");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
