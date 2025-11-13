import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function Navbar({ onSearch }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    onSearch(q);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left Section - Logo and Title */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => {
            setQ("");
            onSearch("");
            navigate("/");
          }}
        >
          <span className="text-xl">🛒</span>
          <h1 className="text-base font-semibold text-gray-800 tracking-tight">
            Web3 Shopping Cart
          </h1>
        </div>


        {/* Right Section - Search */}
        <form onSubmit={submit} className="relative w-64">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products... by name & category"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
          />
          <button
            type="submit"
            aria-label="search"
            className="absolute right-3 top-2.5 text-gray-500 hover:text-black transition"
          >
            <Search size={16} />
          </button>
        </form>
      </div>
    </header>
  );
}
