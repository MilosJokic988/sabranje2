import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand */}
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/logo1.png" alt="Сабрање" className="brand-logo" />
          <span className="brand-text">САБРАЊЕ</span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="nav-desktop">
          <NavLink to="/">Почетна</NavLink>
          <NavLink to="/about">О нама</NavLink>
          <NavLink to="/ourgold">Наш циљ</NavLink>
        </nav>

        {/* Hamburger */}
        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="nav-mobile">
          <NavLink to="/" onClick={() => setOpen(false)}>Почетна</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>О нама</NavLink>
          <NavLink to="/ourgold" onClick={() => setOpen(false)}>Наш циљ</NavLink>
        </nav>
      )}
    </header>
  );
}
