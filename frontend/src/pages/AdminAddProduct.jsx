import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AdminAddProduct = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    era: "",
    stock: "",
    category: "",
    image: "",
  });

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">Access Denied</h1>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/products", form, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      toast.success("Product created successfully ✨");
      navigate("/admin/stock");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create product"
      );
    }
  };

  return (
  <div className="min-h-screen bg-zinc-950 text-white py-16 px-6">
    
    <div className="max-w-3xl mx-auto">


      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">
          Add New Product
        </h1>
        <p className="text-gray-400 mt-3">
          Create and publish a new product to your store
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 space-y-10"
      >


        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-300">
            Basic Information
          </h2>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Product Name *
            </label>
            <input
              name="name"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Description
            </label>
            <textarea
              name="description"
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>


        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-300">
            Pricing & Inventory
          </h2>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Price *
              </label>
              <input
                name="price"
                type="number"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Stock
              </label>
              <input
                name="stock"
                type="number"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
          </div>
        </div>


        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-300">
            Classification
          </h2>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Era *
            </label>
            <select
              name="era"
              required
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <option value="">Select Era</option>
              <option value="debut">Debut</option>
              <option value="fearless">Fearless</option>
              <option value="speak-now">Speak Now</option>
              <option value="red">Red</option>
              <option value="1989">1989</option>
              <option value="reputation">Reputation</option>
              <option value="lover">Lover</option>
              <option value="folklore">Folklore</option>
              <option value="evermore">Evermore</option>
              <option value="midnights">Midnights</option>
              <option value="ttpd">TTPD</option>
              <option value="tloasg">TLOASG</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Category *
            </label>
            <input
              name="category"
              required
              onChange={handleChange}
              placeholder="Vinyl, Apparel, Accessories"
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Image URL
            </label>
            <input
              name="image"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-zinc-800">
          <button
            type="button"
            onClick={() => navigate("/admin/stock")}
            className="px-6 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Create Product
          </button>
        </div>
      </form>
    </div>
  </div>
);
};
export default AdminAddProduct;