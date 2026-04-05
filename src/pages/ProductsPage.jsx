import React from 'react';
import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Link } from "react-router-dom";

const ProductsPage = () => {
    const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);
  return (
    <>
    <div className="bg-light min-vh-100">
      <div className=" py-4  text-center mb-4 ">
        <h2 className=" m-0">All Products</h2>
      </div>
      <div className="container pb-5">
        <div className="row g-3">
          {products.map((item) => (
            <div key={item.id} className="col-lg-3 col-md-4 col-6">
              <Link
                to={`/details?id=${item.id}`}
                className="text-decoration-none text-dark"
              >
                <Card product={item} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

export default ProductsPage;
