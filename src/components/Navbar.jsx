import logo from "../assests/header-logo-group.png";
import icon from "../assests/User.png";

const Navbar = () => (
  <nav className="navbar navbar-light bg-white py-2 shadow-sm sticky-top">
    <div className="container d-flex justify-content-between align-items-center" style={{ marginLeft:"5px"}}>
      <div className="navbar-brand d-flex align-items-center " >
        <img
          src={logo}
          alt="Logo"
          style={{
            height: "40px",
            objectFit: "contain",
           
          }}
        />
      </div>

      <div className="d-flex align-items-center">
  <div
    className="rounded-circle d-flex align-items-center justify-content-center ms-auto"
    style={{
      width: "45px",
      height: "45px",
      cursor: "pointer",
    }}
  >
    <img
      src={icon}
      alt="User Profile"
      style={{ width: "35px", height: "35px" }}
    />
  </div>
</div>
    </div>
  </nav>
);

export default Navbar;
