import { useState } from "react";
import { motion } from "framer-motion";

export default function FiltersPanel({ onChange }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const apply = () => onChange({ q, category, minPrice, maxPrice });

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white p-5 rounded-xl shadow-lg mb-6 border border-gray-100"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search products..." className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition" />
        <select value={category} onChange={(e)=>setCategory(e.target.value)} className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition">
          <option value="">All categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Fashion">Fashion</option>
          <option value="Books">Books</option>
          <option value="Furniture">Furniture</option>
        </select>
        <input value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} placeholder="Min price" className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition" />
        <input value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} placeholder="Max price" className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition" />
      </div>
      <div className="mt-4 flex gap-3">
        <button onClick={apply} className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">Apply</button>
        <button onClick={() => { setQ(""); setCategory(""); setMinPrice(""); setMaxPrice(""); onChange({}); }} className="px-5 py-2 border rounded-lg hover:bg-gray-100 transition">Reset</button>
      </div>
    </motion.div>
  );
}
