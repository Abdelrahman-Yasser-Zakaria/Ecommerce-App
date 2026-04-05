import React from "react";
import { useState } from "react";
import { HeartFill } from "react-bootstrap-icons";

const Card = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) return null;
  const { title, price, thumbnail, description, category } = product;

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div
      className="card h-100 border-0 shadow-sm position-relative overflow-hidden"
      style={{ borderRadius: "15px", transition: "transform 0.3s ease" }}
    >
      <button
        onClick={toggleFavorite}
        className="btn btn-white position-absolute top-0 end-0 m-2 rounded-circle shadow-sm d-flex align-items-center justify-content-center"
        style={{
          zIndex: 10,
          width: "42px",
          height: "42px",
          backgroundColor: "white",
          transition: "all 0.3s ease",
        }}
        aria-label="Add to wishlist"
      >
        <HeartFill
          size={20}
          style={{
            color: isFavorite ? "#dc3545" : "#ced4da",
          }}
        />
      </button>

      <div
        className="p-2"
        style={{ borderRadius: "15px 15px 0 0", width: "320px" }}
      >
        <img
          src={thumbnail}
          className="card-img-top"
          alt={title}
          style={{
            height: "200px",
            objectFit: "contain",
            borderRadius: "12px",
          }}
        />
      </div>

      <div className="card-body pt-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6
            className="card-title mb-0"
            style={{ maxWidth: "70%" ,fontSize:"16px"}}
            title={title}
          >
            {title}
          </h6>
          <span className="fw-bold text-secondary">${price}</span>
        </div>

    
        <p
          className="card-text text-muted mb-0"
          style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
        >
          {description
            ? description.length > 60
              ? description.substring(0, 60) + "..."
              : description
            : category}
        </p>
      </div>
    </div>
  );
};

export default Card;
