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
import Deserts from "./Deserts";
import CoolDrinks from "./CoolDrinks";
import Register from "./Register";
import Login from "./Login";

import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";



function App() {

  const cartItems = useSelector(
    globalState => globalState.cart
  );

  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  let logoutLogics = () => {
    localStorage.removeItem("loggedInUser");

    window.location.reload();
  }

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* NAVIGATION BAR */}
        <nav className="navbar">

          {/* BITEIN LOGO */}
          <NavLink to="/home" className="company-logo">

            <h1>
              <span className="brand-icon">🍴</span>
              BiteIn<span className="brand-dot">.</span>
            </h1>

            <p>EVERY BITE BEGINS HERE</p>

          </NavLink>

          {/* NAVIGATION MENU */}
          <div className="nav-menu">

            <NavLink to="/home" className="nav-link">
              🏠 Home
            </NavLink>

            <NavLink to="/veg" className="nav-link">
              🥗 Veg
            </NavLink>

            <NavLink to="/nonveg" className="nav-link">
              🍗 Non-Veg
            </NavLink>

            <NavLink to="/deserts" className="nav-link">
              🍰 Desserts
            </NavLink>

            <NavLink to="/cooldrinks" className="nav-link">
              🥤 Cool Drinks
            </NavLink>

            {/* <NavLink to="/aboutus" className="nav-link">
              ℹ️ About Us
            </NavLink> */}

            <NavLink to="/cart" className="nav-link">
              🛒 Cart
              <span className="cart-count">
                {cartItems.length}
              </span>

            </NavLink>
            <NavLink to="/register" className="nav-link">
              Register
            </NavLink>

             {user ? (
              <>
                {/* <span>Welcome {user.email.substring(0,user,email.indexOf("@"))}</span> */}
                <span>Welcome {user.email.split("@")[0]}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <NavLink to="/login" className="nav-link">
              <span>Login</span>
            </NavLink>
            )}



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

            <Route path="/deserts" element={<Deserts />} />

            <Route path="/cooldrinks" element={<CoolDrinks />} />

            <Route path="/aboutus" element={<AboutUs />} />

            <Route path="/cart" element={<Cart />} />

             <Route path="/register" element={<Register />} />

               <Route path="/login" element={<Login />} />



          </Routes>

        </main>
                

        {/* REACT TOASTIFY NOTIFICATIONS */}
        <ToastContainer
  position="top-right"
  autoClose={2000}
  theme="colored"
  newestOnTop={true}
/>

      </div>

      

    </BrowserRouter>
  );
}

export default App;