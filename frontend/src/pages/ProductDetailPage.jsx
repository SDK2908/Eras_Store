import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    };

    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    addToCart(product);
    toast.success("Added to cart 🛒");
  };

  if (!product)
    return (
      <div className="p-10 text-white">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-xl shadow-2xl"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="opacity-80 mb-6">
            {product.description}
          </p>

          <div className="text-2xl font-semibold mb-6">
            ₹ {product.price}
          </div>

          <button
  disabled={product.stock === 0 || addingId === product._id}
  onClick={(e) => handleAddToCart(e, product)}
  className={`mt-4 btn btn-sm ${
    product.stock === 0
      ? "bg-gray-500 cursor-not-allowed"
      : addingId === product._id
      ? "btn-success"
      : "btn-primary"
  }`}
>
  {product.stock === 0
    ? "Out of Stock"
    : addingId === product._id
    ? "Added ✓"
    : "Add to Cart"}
</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;