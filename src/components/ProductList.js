import React from "react";
import useFetch from "../hooks/useFetch";

const ProductList = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) {
    return <p>Loading data... please wait</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Products List</h2>

      {data &&
        data.slice(0, 10).map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            <p><b>{item.title}</b></p>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}
    </div>
  );
};

export default ProductList;