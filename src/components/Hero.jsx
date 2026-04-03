import React from "react";
import backgroundImage from "../assests/ad.png";
import backgroundPattern from "../assests/icons.png";
import personImage from "../assests/image 2.png";

const Hero = () => {
  return (
    <div
      className="container-fluid text-white position-relative d-flex align-items-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        width: "100%",
        height: "364px",
        backgroundPosition: "center",
        overflow: "hidden",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      
      <div
        className="position-absolute top-0 start-0 w-100 h-100 opacity-20"
        style={{ pointerEvents: "none", backgroundImage: `url(${backgroundPattern})`, backgroundRepeat: "repeat" }}
      />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
         
          <div className="col-md-4 d-none d-md-block">
            <img
              src={personImage}
              alt="Promo model"
              className="img-fluid"
              style={{ 
                height: "363px", 
                objectFit: "contain",
                transform: "scale(1.1) translateX(-70%) translatey(7%)",
                transformOrigin: "bottom",
                
              }}
            />
          </div>

          
          <div className="col-12 col-md-8 text-center pe-md-5">
            <h1 
              className="text-white fw-bold display-4 mb-0 m-auto" 
              style={{ 
                letterSpacing: "-0.01em", 
                lineHeight: "1.2" ,
                fontSize: "3rem",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: "500"
              }}
            >
              Get 50% Off on
            </h1>
            <h1 
              className="text-white fw-bold display-4" 
              style={{ fontSize: "3rem" }}
            >
              Selected categories
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
