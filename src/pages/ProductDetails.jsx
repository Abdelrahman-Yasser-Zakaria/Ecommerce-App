import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { StarFill } from "react-bootstrap-icons";

const ProductDetails = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [prevId, setPrevId] = useState(id);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(() => (!id ? "no-id" : null));

  if (id !== prevId) {
    setPrevId(id);
    setProduct(null);
    setLoading(Boolean(id));
    setError(!id ? "no-id" : null);
  }

  useEffect(() => {
    if (!id) return;
    
    let ignore = false;

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        if (!ignore) {
          setProduct(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) {
          setProduct(null);
          setError("fetch");
          setLoading(false);
        }
      });
      
    return () => {
      ignore = true;
    };
  }, [id]);

  const goBackToProducts = () => navigate("/products");

  if (loading) {
    return (
      <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div
            className="spinner-border text-secondary"
            role="status"
            aria-hidden="true"
          />
          <p className="mt-3 text-muted mb-0">Loading product…</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-light min-vh-100">
        <div className="container py-5">
          <button
            type="button"
            className="btn btn-outline-secondary rounded-pill px-4 mb-4"
            onClick={goBackToProducts}
          >
            ← Back to products
          </button>
          <div
            className="alert alert-danger border-0 shadow-sm"
            style={{ borderRadius: "15px" }}
            role="alert"
          >
            {error === "no-id"
              ? "No product was selected. Use a link that includes a product id (for example /details?id=1)."
              : "We could not load this product. Please try again later."}
          </div>
        </div>
      </div>
    );
  }

  const imageSrc =
    product.images && product.images.length > 0
      ? product.images[0]
      : product.thumbnail;

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5">
        <button
          type="button"
          className="btn btn-outline-secondary rounded-pill px-4 mb-4"
          onClick={goBackToProducts}
        >
          ← Back to products
        </button>

        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-6">
            <div
              className="bg-white p-3 p-md-4 shadow-sm border-0"
              style={{ borderRadius: "15px" }}
            >
              <img
                src={imageSrc}
                alt={product.title}
                className="w-100"
                style={{
                  maxHeight: "420px",
                  objectFit: "contain",
                  borderRadius: "12px",
                }}
              />
            </div>
          </div>
          <div className="col-lg-6">
            <h1 className="h3 mb-3" style={{ fontSize: "1.5rem" }}>
              {product.title}
            </h1>

            <div className="d-flex align-items-center gap-2 mb-3">
              <StarFill className="text-warning" size={22} aria-hidden />
              <span className="fw-semibold">{product.rating}</span>
              <span className="text-muted small">/ 5</span>
            </div>

            <p className="fs-4 fw-bold text-secondary mb-4">${product.price}</p>

            <h2 className="h6 text-uppercase text-muted mb-2">Description</h2>
            <p className="text-muted mb-0" style={{ lineHeight: 1.6 }}>
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
