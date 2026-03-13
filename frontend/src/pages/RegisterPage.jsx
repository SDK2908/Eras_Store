import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      login(res.data);
      toast.success("Welcome to The Eras Store ✨");
      navigate("/");
    } catch {
      toast.error("Something went wrong. Try again.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-300 via-gray-500 to-gray-800 text-white animate-fadeIn">

      <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>

      <div className="absolute w-[600px] h-[600px] bg-white/20 blur-3xl rounded-full -top-40 -left-40 animate-slowFloat"></div>
      <div className="absolute w-[600px] h-[600px] bg-white/10 blur-3xl rounded-full -bottom-40 -right-40 animate-slowFloat"></div>

      <div className="relative w-[420px] p-12 rounded-3xl backdrop-blur-md bg-white/10 border border-white/20 shadow-xl transition duration-700">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif tracking-wide">
            The Eras Store
          </h1>
          <p className="text-sm mt-3 italic text-white/70">
            Begin your story.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-5 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-1 focus:ring-white/70 placeholder-white/60 transition"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email address"
            className="w-full px-5 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-1 focus:ring-white/70 placeholder-white/60 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-1 focus:ring-white/70 placeholder-white/60 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-white text-gray-900 font-semibold hover:opacity-90 transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-white/60">
          Already part of the story?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;