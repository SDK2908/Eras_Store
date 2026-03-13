import { useLocation, Link } from "react-router-dom";

const OrderSuccessPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const orderId = params.get("id");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">
        Order Confirmed 🎉
      </h1>

      <p className="opacity-70 mb-4">
        Your order ID:
      </p>

      <p className="mb-8 font-mono text-lg">
        {orderId}
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-white text-black rounded font-semibold"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccessPage;