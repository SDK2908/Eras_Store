import { useCart } from "../context/CartContext";
import { Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const navigate = useNavigate();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex justify-center">
      <div className="w-full max-w-5xl">

        <h1 className="text-4xl font-bold mb-12 text-center">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center text-gray-400">
            <p className="text-xl mb-6">Your cart is empty.</p>
            <Link
              to="/"
              className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:scale-105 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between items-center bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg"
                >
                  <div>
                    <h2 className="text-lg font-semibold mb-2">
                      {item.name}
                    </h2>

                    <p className="text-gray-400">
                      ₹ {item.price}
                    </p>

                    <div className="flex items-center mt-4 border border-white/20 rounded-lg overflow-hidden w-fit">

                      <button
                        onClick={() => decreaseQty(item._id)}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 transition"
                      >
                        −
                      </button>

                      <span className="px-6 py-2 bg-black text-white font-semibold">
                        {item.qty}
                      </span>

                      <button
                        onClick={() => increaseQty(item._id)}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 transition"
                      >
                        +
                      </button>

                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-6">
                    <div className="text-xl font-semibold">
                      ₹ {item.price * item.qty}
                    </div>

                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      <Trash2 size={22} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-between items-center border-t border-white/20 pt-8">
              <div className="text-2xl font-bold">
                Total: ₹ {total}
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="px-8 py-3 bg-white text-black rounded-xl font-semibold hover:scale-105 transition"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default CartPage;