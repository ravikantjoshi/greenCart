import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../comnponents/ProductCard";
const AllProducts = () => {

  // const [filteredProducts, setFilteredProducts] = useState([]);
 const { products , searchQuery, debouncedSearchQuery} = useAppContext();

// useEffect(() => {
//   if (debouncedSearchQuery.trim().length > 0) {
//     setFilteredProducts(
//       products.filter((product) =>
//         product.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
//       )
//     );
//   } else {
//     setFilteredProducts(products);
//   }
// }, [debouncedSearchQuery, products]);

const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
);


  return (
    <div className="mt-16 flex flex-col">
      <div className="flex flex-col items-end w-max">
        <p className="text-2xl font-medium uppercase">All Products</p>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>
          
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6">
        {filteredProducts
          .filter((product) => product.inStock)
          .map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
      </div>
    </div>
  );
};

export default AllProducts;
