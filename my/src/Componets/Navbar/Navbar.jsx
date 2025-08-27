import React, { useContext, useState } from 'react';
import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.jpg";
import cart_icon from "../../assets/cart_icon.png";
import { ShopContext } from '../../Context/ShopContext';
// import { FaSquareCaretDown } from "react-icons/fa6";

const Navbar = () => {
  const [menu, SetMenu] = useState("home");
  // const [isOpen, setIsOpen] = useState(false);
  const { getTotalcartItems } = useContext(ShopContext);

  // const toggleMenu = () => {
  //   setIsOpen(!isOpen);
  // };

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="Fusion Bar Logo" height="50px" />
        <p>Fusion Bar</p>
      </div>

      {/* Toggle Button (Tablet only)
      <div className="nav-toggle" onClick={toggleMenu}>
        Menu <FaSquareCaretDown />
      </div> */}

      {/* <ul className={`nav-menu ${isOpen ? 'active' : ''}`}> */}
          <ul className='nav-menu'>
        <li onClick={() => { SetMenu("home"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: "#626262" }} to='/' >Home</Link>
          {menu === "home" ? <hr /> : null}
        </li>
        <li onClick={() => { SetMenu("men"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: "#626262" }} to='/mens'>Men</Link>
          {menu === "men" ? <hr /> : null}
        </li>
        <li onClick={() => { SetMenu("women"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: "#626262" }} to='/womens'>Women</Link>
          {menu === "women" ? <hr /> : null}
        </li>
        <li onClick={() => { SetMenu("kids"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: "#626262" }} to='/kids'>Kids</Link>
          {menu === "kids" ? <hr /> : null}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'><img src={cart_icon} alt="Cart" height="40px" /></Link>
        <div className="nav-cart-count">
          {getTotalcartItems()}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
