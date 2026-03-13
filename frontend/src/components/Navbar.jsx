import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut, User, LayoutDashboard } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const eraMatch = location.pathname.match(/era\/([^/]+)/);
  const currentEra = eraMatch ? eraMatch[1] : null;

  const eraColors = {
    red: "border-red-500",
    lover: "border-pink-500",
    reputation: "border-gray-400",
    "1989": "border-blue-400",
    midnights: "border-indigo-400",
    "speak-now": "border-purple-500",
    fearless: "border-yellow-400",
    debut: "border-green-500",
    folklore: "border-gray-500",
    evermore: "border-amber-500",
    ttpd: "border-neutral-400",
    tloasg: "border-orange-500",
  };


  const eraTints = {
    red: "rgba(127, 29, 29, 0.45)",
    lover: "rgba(236, 72, 153, 0.35)",
    reputation: "rgba(75, 85, 99, 0.35)",
    "1989": "rgba(56, 189, 248, 0.35)",
    midnights: "rgba(30, 27, 75, 0.45)",
    "speak-now": "rgba(124, 58, 237, 0.35)",
    fearless: "rgba(250, 204, 21, 0.35)",
    debut: "rgba(22, 163, 74, 0.35)",
    folklore: "rgba(107, 114, 128, 0.35)",
    evermore: "rgba(146, 64, 14, 0.35)",
    ttpd: "rgba(163, 163, 163, 0.35)",
    tloasg: "rgba(249, 115, 22, 0.35)",
  };

  const navbarBg = `
    linear-gradient(
      to bottom,
      ${eraTints[currentEra] || "rgba(0,0,0,0.6)"},
      rgba(0,0,0,0.9)
    )
  `;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const totalQty = cartItems.reduce(
    (acc, item) => acc + item.qty,
    0
  );

  return (
    <div
      className={`navbar text-white border-b px-6 transition-all duration-500 backdrop-blur-md ${
        eraColors[currentEra] || "border-white/20"
      }`}
      style={{ background: navbarBg }}
    >
      
      <div className="flex-1">
        <Link
          to="/"
          className="text-2xl font-bold tracking-widest hover:tracking-[0.2em] transition-all duration-300"
        >
          ERAS STORE
        </Link>
      </div>

     
      <div className="flex items-center gap-6">

        {user && user.role !== "admin" && (
          <Link
            to="/my-orders"
            className="text-sm hover:text-blue-400 transition"
          >
            My Orders
          </Link>
        )}

        {user && user.role === "admin" && (
          <Link
            to="/admin"
            className="flex items-center gap-1 text-sm hover:text-yellow-400 transition"
          >
            <LayoutDashboard className="w-4 h-4" />
            Admin
          </Link>
        )}

        {user && user.role !== "admin" && (
          <Link to="/cart" className="relative">
            <ShoppingCart className="w-6 h-6 hover:scale-110 transition" />

            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 text-xs bg-white text-black rounded-full px-2 py-[2px] font-semibold">
                {totalQty}
              </span>
            )}
          </Link>
        )}


        {user ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm hover:text-red-400 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-1 text-sm hover:text-pink-400 transition"
          >
            <User className="w-4 h-4" />
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;