import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../lib/axios";
import toast from "react-hot-toast";

const CheckoutPage = () => {
  const { cartItems, clearCart, fetchCart } = useCart();
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [phone, setPhone] = useState(user?.shippingInfo?.phone || "");
  const [street, setStreet] = useState(user?.shippingInfo?.address?.street || "");
  const [city, setCity] = useState(user?.shippingInfo?.address?.city || "");
  const [stateName, setStateName] = useState(user?.shippingInfo?.address?.state || "");
  const [pincode, setPincode] = useState(user?.shippingInfo?.address?.pincode || "");
  const [country, setCountry] = useState(user?.shippingInfo?.address?.country || "");

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    if (!phone || !street || !city || !stateName || !pincode || !country) {
      toast.error("Please fill all shipping details");
      return;
    }

    try {
      setLoading(true);

      const shippingData = {
        phone,
        address: {
          street,
          city,
          state: stateName,
          pincode,
          country,
        },
      };

      const { data } = await api.post(
        "/orders",
        { shippingInfo: shippingData },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      const profileRes = await api.put(
        "/users/profile",
        { shippingInfo: shippingData },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      if (setUser) {
        setUser((prev) => ({
          ...prev,
          shippingInfo: profileRes.data.shippingInfo,
        }));
      }

      toast.success("Order placed successfully");

      clearCart();
      await fetchCart();

      navigate(`/order-success?id=${data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-start py-16 px-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <h2 className="text-2xl font-semibold mb-4 border-b border-white/20 pb-2">
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div key={item._id} className="flex justify-between mb-3">
                <span>{item.name} x {item.qty}</span>
                <span>₹ {item.price * item.qty}</span>
              </div>
            ))}

            <div className="border-t border-white/20 mt-4 pt-4 text-xl font-bold">
              Total: ₹ {total}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4 border-b border-white/20 pb-2">
              Shipping Details
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <input
                type="text"
                placeholder="Street Address"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <input
                type="text"
                placeholder="State"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <input
                type="text"
                placeholder="Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />

              <input
                type="text"
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full mt-8 py-3 bg-white text-black rounded-xl font-semibold hover:scale-105 transition-transform duration-200"
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;