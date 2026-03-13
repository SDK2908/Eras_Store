import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const eraThemes = {
  debut: `linear-gradient(135deg, #6DBE45 0%, #3FA34D 35%, #1F7A8C 65%, #F2C14E 100%)`,
  fearless: `radial-gradient(circle at 50% 40%, rgba(255, 215, 120, 0.5), transparent 60%), linear-gradient(180deg, #EED68F 0%, #C89F2D 60%, #6E4A12 100%)`,
  "speak-now": `radial-gradient(circle at 50% 50%, #8A4CC2 0%, transparent 60%), linear-gradient(180deg, #4A1F6D 0%, #2A103C 100%)`,
  red: `linear-gradient(180deg, #B9472E 0%, #D17C5B 50%, #6E4A3A 100%)`,
  "1989": `linear-gradient(135deg, #EAF4FB 0%, #BFDDF2 40%, #8FC5E8 70%, #6BAED6 100%)`,
  reputation: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08), transparent 60%), linear-gradient(180deg, #D9D9D9 0%, #7A7A7A 50%, #111111 100%)`,
  lover: `radial-gradient(circle at 20% 30%, #FFB6D9 0%, transparent 50%), radial-gradient(circle at 80% 70%, #A6D8FF 0%, transparent 50%), linear-gradient(180deg, #FFC2E2 0%, #C7B6FF 50%, #FFE0A8 100%)`,
  folklore: "#6E6E6E",
  evermore: `linear-gradient(180deg, #A69283 0%, #75260A 45%, #40140A 100%)`,
  midnights: `radial-gradient(circle at 60% 30%, rgba(180, 200, 255, 0.08), transparent 60%), linear-gradient(180deg, #0E1A2B 0%, #1B2238 40%, #2A1F2F 70%, #111118 100%)`,
  ttpd: `linear-gradient(180deg, #F2EFEA 0%, #D8D2C8 40%, #BEB6AA 70%, #8E8478 100%)`,
  tloasg: `radial-gradient(circle at 50% 18%, rgba(255, 60, 0, 0.85) 0%, rgba(255, 60, 0, 0.6) 28%, rgba(255, 60, 0, 0.3) 60%, transparent 92%), #00F5C3`
};

const eraCardStyles = {
  debut: "bg-green-900/30 border-green-300/20 text-white",
  fearless: "bg-yellow-800/30 border-yellow-300/30 text-white",
  "speak-now": "bg-purple-900/30 border-purple-300/30 text-white",
  red: "bg-red-900/30 border-red-300/30 text-white",
  "1989": "bg-blue-900/20 border-blue-300/30 text-white",
  reputation: "bg-black/60 border-gray-400/20 text-white",
  lover: "bg-pink-200/20 border-pink-300/40 text-white",
  folklore: "bg-gray-700/40 border-gray-300/20 text-white",
  evermore: "bg-amber-900/30 border-amber-300/30 text-white",
  midnights: "bg-indigo-900/40 border-indigo-400/30 text-white",
  ttpd: "bg-neutral-200/40 border-neutral-400/30 text-black",
  tloasg: "bg-orange-900/30 border-orange-300/30 text-white"
};

const EraProductsPage = () => {
  const { eraName } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [addingId, setAddingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products?era=${eraName}`);
        setProducts(res.data);
      } catch {
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [eraName]);

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }
    try {
      setAddingId(product._id);
      await addToCart(product._id, 1);
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setTimeout(() => setAddingId(null), 600);
    }
  };

  return (
    <div
      className="relative min-h-screen px-6 py-12 transition-all duration-500"
      style={{ background: eraThemes[eraName] || "#000" }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 text-white">
        <button
  onClick={() => navigate("/", { state: { fromEra: eraName } })}
  className="absolute top-8 left-8 text-3xl opacity-80 hover:opacity-100 hover:scale-110 transition duration-200"
>
  ←
</button>

        <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 capitalize tracking-widest">
          {eraName.replace("-", " ")} Era
        </h1>

        {loading && (
          <div className="text-center text-lg opacity-70">
            Loading products...
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <div
                key={product._id}
                className={`backdrop-blur-xl border shadow-2xl hover:-translate-y-2 hover:scale-105 transition duration-300 p-6 rounded-2xl ${
                  eraCardStyles[eraName]
                }`}
              >
                <h2 className="text-xl font-semibold">
                  {product.name}
                </h2>

                <p className="opacity-80 line-clamp-2 mt-2">
                  {product.description}
                </p>

                <div className="mt-3 font-semibold text-lg">
                  ₹ {product.price}
                </div>

                <button
                  disabled={addingId === product._id}
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-lg text-sm font-medium bg-white text-black hover:bg-gray-200 transition"
                >
                  {addingId === product._id ? "Added ✓" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EraProductsPage;