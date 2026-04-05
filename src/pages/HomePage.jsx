import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Card from "./../components/Card";

const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products.slice(0, 8));
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <>
      <Hero />
      <div className="container py-5">
        <h2 className="text-center mb-5" style={{ fontSize: "40px" }}>
          Products
        </h2>
        <div className="row g-4">
          {products.map((item) => (
            <div key={item.id} className=" col-lg-3 col-md-4 col-6">
              <Link
                to={`/details?id=${item.id}`}
                className="text-decoration-none text-dark"
              >
                <Card product={item} />
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <Link
            to="/products"
            className="btn  rounded-pill px-5 fw-bold shadow-sm"
            style={{color:"#F61B5A"}}
          >
            See More
          </Link>
        </div>
      </div>
    </>
  );
};

export default HomePage;
