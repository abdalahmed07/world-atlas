import { NavLink } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [show, setShow] = useState(false);

  const handleButtonToggle = () => {
    setShow(!show);
  };

  return (
    <header>
      <div className="container">
        <div className="grid navbar-grid">
          <div className="Logo">
            <NavLink to="/">
              <h1>WorldAtlas</h1>
            </NavLink>
          </div>

          {/* Hamburger button */}
          <div className="ham-menu" onClick={handleButtonToggle}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>

          <nav className={show ? "menu-mobile" : "menu-web"}>
            <ul>
              <li>
                <NavLink to="/" onClick={() => setShow(false)}>Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={() => setShow(false)}>About</NavLink>
              </li>
              <li>
                <NavLink to="/country" onClick={() => setShow(false)}>Country</NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={() => setShow(false)}>Contact</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
