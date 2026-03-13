import { createContext, useContext, useState, useEffect } from "react";
import api from "../lib/axios";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loadingCart, setLoadingCart] = useState(false);


  const fetchCart = async () => {
    if (!user) {
      setCartItems([]);
      return;
    }

    try {
      setLoadingCart(true);

      const { data } = await api.get("/cart", {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      if (data && data.cartItems) {
        // Normalize data for frontend usage
        const formattedItems = data.cartItems.map((item) => ({
          _id: item.product._id,
          name: item.product.name,
          price: item.product.price,
          image: item.product.image,
          stock: item.product.stock,
          qty: item.quantity,
        }));

        setCartItems(formattedItems);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      setCartItems([]);
    } finally {
      setLoadingCart(false);
    }
  };


  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    try {
      await api.post(
        "/cart",
        { productId, quantity },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      await fetchCart(); // Sync after adding
      toast.success("Added to cart 🛒");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to add to cart"
      );
    }
  };



  const updateCartItem = async (productId, quantity) => {
    try {
      await api.put(
        `/cart/${productId}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      await fetchCart();
    } catch (error) {
      toast.error("Failed to update cart");
    }
  };

const increaseQty = async (productId) => {
  const item = cartItems.find((i) => i._id === productId);
  if (!item) return;

  const newQty = item.qty + 1;

  if (newQty > item.stock) {
    toast.error("Cannot exceed available stock");
    return;
  }

  await updateCartItem(productId, newQty);
};

const decreaseQty = async (productId) => {
  const item = cartItems.find((i) => i._id === productId);
  if (!item) return;

  const newQty = item.qty - 1;

  if (newQty < 1) {
    return;
  }

  await updateCartItem(productId, newQty);
};

  const removeFromCart = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      await fetchCart();
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };


  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <CartContext.Provider
  value={{
    cartItems,
    loadingCart,
    addToCart,
    updateCartItem,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    fetchCart,
  }}
>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);