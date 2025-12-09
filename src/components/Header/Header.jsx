import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <div className="header-wrapper">

      <div className="top-bar">
        <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50% <span>ShopNow</span></p>

        <div className="lang">
          English ▼
        </div>
      </div>

      <header className="header">
        <div className="header-left">
          <h2 className="logo">Exclusive</h2>

          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>
            <Link to="/sing">Sign Up</Link>
          </nav>
        </div>

        <div className="header-right">
          <div className="search-box">
            <input type="text" placeholder="What are you looking for?" />
            <span className="search-icon">🔍</span>
          </div>

          <span className="icon">♡</span>
          <span className="icon">🛒</span>
        </div>
      </header>

    </div>
  );
}

export default Header;