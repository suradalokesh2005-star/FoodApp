import React from "react";
import {
  BrowserRouter,
  NavLink,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

function App() {

  const cartItems = useSelector(globalState => globalState.cart);

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* NAVIGATION BAR */}
        <nav className="navbar">

          {/* BITEIN BRAND LOGO */}
          <NavLink to="/home" className="company-logo">

            <h1>
              <span className="brand-icon">🍴</span>
              BiteIn<span className="brand-dot">.</span>
            </h1>

            <p>EVERY BITE BEGINS HERE</p>

          </NavLink>


          {/* NAVIGATION MENU */}
          <div className="nav-menu">

            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </NavLink>


            <NavLink
              to="/veg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-icon">🥗</span>
              <span>Veg</span>
            </NavLink>


            <NavLink
              to="/nonveg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-icon">🍗</span>
              <span>Non-Veg</span>
            </NavLink>


            <NavLink
              to="/aboutus"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-icon">ℹ️</span>
              <span>About Us</span>
            </NavLink>


            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-icon">🛒</span>
              <span>Cart</span>

              <span className="cart-count">
                {cartItems.length}
              </span>

            </NavLink>

          </div>

        </nav>


        {/* MAIN PAGE CONTENT */}
        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<NonVeg />} />

            <Route path="/aboutus" element={<AboutUs />} />

            <Route path="/cart" element={<Cart />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;