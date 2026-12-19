import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./Deserts.css";

function Deserts() {

  const dispatch = useDispatch();

  const desserts = [
    { id: 101, name: "Chocolate Cake", price: 120, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 102, name: "Ice Cream", price: 80, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsjX_LLodRGCYMHTu-e5d1N7RFoT5V3dK-YTtwk6d_mQ&s=10" },
    { id: 103, name: "Chocolate Brownie", price: 100, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 104, name: "Cheesecake", price: 150, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 105, name: "Cupcake", price: 60, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 106, name: "Donuts", price: 70, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 107, name: "Waffles", price: 130, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },
    { id: 108, name: "Pancakes", price: 110, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500" },
    { id: 109, name: "Gulab Jamun", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgWW0kV22NQ78-1YhY6AZn4BV4zj0IG-zoAi1ywTmtTA&s=10" },
    { id: 110, name: "Rasmalai", price: 70, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2JqpuS-ogEBF8q-_vzCgT5WsdF7JjXiOHZfurWzHiFw&s=10" },
    { id: 111, name: "Tiramisu", price: 160, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },
    { id: 112, name: "Macarons", price: 90, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500" },
    { id: 113, name: "Fruit Salad", price: 80, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500" },
    { id: 114, name: "Pudding", price: 75, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 115, name: "Muffin", price: 65, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500" },
    { id: 116, name: "Chocolate Mousse", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5V_GWnp7-0cRtju7Tw1vDC4Ap2pJrG7vXXXNVY-KapA&s=10" },
    { id: 117, name: "Apple Pie", price: 140, image: "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=500" },
    { id: 118, name: "Churros", price: 100, image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=500" },
    { id: 119, name: "Ice Cream Sundae", price: 150, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 120, name: "Red Velvet Cake", price: 180, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="desserts-page">

      <ToastContainer position="top-right" autoClose={2000} />

      {/* <div className="desserts-header">
        <span>🍰 SWEET MOMENTS</span>
        <h1>Delicious <span>Desserts</span></h1>
        <p>Make every moment sweeter with our delicious desserts.</p>

        <Link to="/cart" className="desserts-cart-link">
          🛒 View Cart
        </Link>
      </div> */}

      <div className="desserts-container">

        {desserts.map((item) => (

          <div className="dessert-card" key={item.id}>

            <div className="dessert-image">
              <img src={item.image} alt={item.name} />
              <span className="dessert-badge">Sweet Treat</span>
            </div>

            <div className="dessert-details">

              <h3>{item.name}</h3>

              <p>Freshly prepared and delicious.</p>

              <div className="dessert-footer">

                <h4>₹{item.price}</h4>

                <button
                  className="dessert-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  + Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Deserts;