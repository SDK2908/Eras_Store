import { useEffect, useState } from "react";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders", {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        setOrders(data);
      } catch (error) {
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex justify-center">
      <div className="w-full max-w-5xl">

        <h1 className="text-4xl font-bold mb-12 text-center tracking-wide">
          My Orders
        </h1>

        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : orders.length === 0 ? (
          <div className="text-center text-gray-400">
            <p className="text-xl mb-6">No orders yet.</p>
            <Link
              to="/"
              className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:scale-105 transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white/5 border border-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl hover:shadow-2xl transition"
              >

                <div className="flex justify-between items-center mb-6">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">
                      Order ID
                    </p>
                    <p className="font-mono text-sm opacity-80">
                      {order._id}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-1 text-xs font-semibold rounded-full ${
                      order.status === "delivered"
                        ? "bg-green-600/20 text-green-400"
                        : order.status === "shipped"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-gray-600/20 text-gray-300"
                    }`}
                  >
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-3">
                  {order.orderItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex justify-between text-sm"
                    >
                      <span className="opacity-90">
                        {item.product?.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        ₹ {item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 mt-6 pt-6 flex justify-between items-center">
                  <div className="text-sm text-gray-400">
                    Payment:{" "}
                    <span className="text-white font-medium">
                      {order.paymentStatus}
                    </span>
                  </div>

                  <div className="text-lg font-bold">
                    ₹ {order.totalPrice}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrdersPage;