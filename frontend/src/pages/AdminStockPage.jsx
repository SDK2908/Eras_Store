import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const AdminStockPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);


  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">Access Denied</h1>
      </div>
    );
  }


  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleRestock = async (id) => {
    const quantity = Number(prompt("Enter quantity to add:"));
    if (!quantity || quantity <= 0) return;

    try {
      await api.put(
        `/products/${id}/stock`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      toast.success("Stock updated successfully ✨");
      fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update stock"
      );
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white p-10">


    <div className="flex justify-between items-center mb-12">
      <div>
        <h1 className="text-4xl font-bold tracking-wide">
          Admin Dashboard
        </h1>
        <p className="text-gray-400 mt-2">
          Manage products and inventory
        </p>
      </div>

      <button
        onClick={() => navigate("/admin/add-product")}
        className="btn bg-white text-black hover:bg-gray-200 border-none"
      >
        + Add Product
      </button>
    </div>


    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
          key={product._id}
          className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl hover:scale-[1.02] transition duration-300"
        >
          <h2 className="text-xl font-semibold mb-2">
            {product.name}
          </h2>

          <p className="text-sm text-gray-400 capitalize mb-1">
            Era: {product.era}
          </p>

          <p className="text-sm mb-4">
            Stock:{" "}
            <span className="font-bold">
              {product.stock}
            </span>
          </p>

          <button
            onClick={() => handleRestock(product._id)}
            className="btn btn-sm bg-white text-black hover:bg-gray-200 border-none w-full"
          >
            Add Stock
          </button>
        </div>
      ))}
    </div>
  </div>
);
};

export default AdminStockPage;