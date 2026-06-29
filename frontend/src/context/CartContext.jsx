import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../api/api";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([]);

  // -----------------------------
  // Load Cart
  // -----------------------------
  const loadCart = async () => {

    const token = localStorage.getItem("token");

    if (!token) return;

    try {

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    loadCart();

  }, []);

  // -----------------------------
  // Add To Cart
  // -----------------------------
  const addToCart = async (product) => {

    const token = localStorage.getItem("token");

    if (!token) {

      alert("Please login first");

      return;
    }

    try {

      await API.post(
        "/cart",
        {
          product_id: product.id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadCart();

    } catch (err) {

      console.log(err);

    }

  };

  // -----------------------------
  // Increase Quantity
  // -----------------------------
  const increaseQty = async (item) => {

    const token = localStorage.getItem("token");

    await API.put(
      `/cart/${item.id}`,
      {
        quantity: item.quantity + 1,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    loadCart();

  };

  // -----------------------------
  // Decrease Quantity
  // -----------------------------
  const decreaseQty = async (item) => {

    if (item.quantity === 1) return;

    const token = localStorage.getItem("token");

    await API.put(
      `/cart/${item.id}`,
      {
        quantity: item.quantity - 1,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    loadCart();

  };

  // -----------------------------
  // Remove Item
  // -----------------------------
  const removeFromCart = async (id) => {

    const token = localStorage.getItem("token");

    await API.delete(`/cart/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    loadCart();

  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        totalPrice,
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};