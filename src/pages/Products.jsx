import React, { useEffect } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import Loading from "../assets/Loading4.webm";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const { data, fetchAllProducts } = getData();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
      <h1 className="text-2xl md:text-3xl font-bold my-6">
        All Products
      </h1>

      {data.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside className="lg:w-64 shrink-0">
            <FilterSection />
          </aside>

          {/* Product grid */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[400px] gap-3">
          <video
            src={Loading}
            autoPlay
            loop
            muted
            playsInline
            className="w-24 h-24"
          />
          <p className="text-gray-500 animate-pulse">
            Loading products...
          </p>
        </div>
      )}
    </div>
  );
};

export default Products;