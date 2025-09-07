import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import FiltersPanel from "../components/FiltersPanel";
import ProductCard from "../components/ProductCard";
import productsData from "../utils/productsData";
import { CartContext } from "../context/CartContext.jsx";

export default function Products() {
  const [filters, setFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let filtered = productsData;

    if (filters.q && filters.q.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(filters.q.toLowerCase().trim())
      );
    }

    if (filters.category && filters.category !== "") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.minPrice) filtered = filtered.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) filtered = filtered.filter(p => p.price <= Number(filters.maxPrice));

    setFilteredProducts(filtered);
  }, [filters]);

  const handleAdd = (id) => {
    addToCart(id, 1);
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="p-4 min-h-[70vh] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
    >
      <FiltersPanel onChange={setFilters} />

      {filteredProducts.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={{
                _id: product._id,
                title: product.name,
                description: product.category, // temporary description
                price: product.price,
                imageUrl: product.image, // imported image
              }}
              onAdd={handleAdd}
            />
          ))}
        </motion.div>
      ) : (
        <p className="text-gray-500 mt-4">No products found.</p>
      )}
    </motion.div>
  );
}
