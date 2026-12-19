import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "./CoolDrinks.css";

function CoolDrinks() {

  const dispatch = useDispatch();

  const drinks = [
    { id: 201, name: "Coca Cola", price: 40, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
    { id: 202, name: "Sprite", price: 40, image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=500" },
    { id: 203, name: "Pepsi", price: 40, image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500" },
    { id: 204, name: "Fresh Lime Soda", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoEyrNI0Z6S0o35izA4jLRWsjcfXahrR1g7aB1OmpePA&s=10" },
    { id: 205, name: "Mango Juice", price: 60, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 206, name: "Orange Juice", price: 60, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500" },
    { id: 207, name: "Lemon Juice", price: 45, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuXXb6R4-h0pw4Fc0N2o6zV_xKK5VThSzbvZSXq1uiqg&s=10" },
    { id: 208, name: "Cold Coffee", price: 80, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
    { id: 209, name: "Chocolate Milkshake", price: 100, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 210, name: "Strawberry Milkshake", price: 100, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=500" },
    { id: 211, name: "Oreo Milkshake", price: 110, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 212, name: "Watermelon Juice", price: 55, image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500" },
    { id: 213, name: "Pineapple Juice", price: 65, image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=500" },
    { id: 214, name: "Blue Lagoon", price: 90, image: "https://saltandbaker.com/wp-content/uploads/2021/08/Blue-Lagoon-Mocktail-featured.jpg" },
    { id: 215, name: "Mojito", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDc5oW6bFQNgCJoCoSK5tjq1ImF72L1b3NZsNZRx9FeQ&s=10" },
    { id: 216, name: "Iced Tea", price: 70, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },
    { id: 217, name: "Badam Milk", price: 60, image: "https://images.unsplash.com/photo-1571328003758-4a3921661729?w=500" },
    { id: 218, name: "Rose Milk", price: 60, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500" },
    { id: 219, name: "Sweet Lassi", price: 50, image: "https://images.unsplash.com/photo-1571328003758-4a3921661729?w=500" },
    { id: 220, name: "Falooda", price: 120, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="cooldrinks-page">

      <ToastContainer position="top-right" autoClose={2000} />

      <div className="cooldrinks-header">

        {/* <span>🥤 REFRESH YOURSELF</span>

        <h1>
          Cool <span>Drinks</span>
        </h1>

        <p>
          Refresh your day with our delicious juices and beverages.
        </p>

        <Link to="/cart" className="cooldrinks-cart-link">
          🛒 View Cart
        </Link> */}

      </div>

      <div className="cooldrinks-container">

        {drinks.map((item) => (

          <div className="cooldrink-card" key={item.id}>

            <div className="cooldrink-image">

              <img src={item.image} alt={item.name} />

              <span className="cooldrink-badge">
                Refreshing
              </span>

            </div>

            <div className="cooldrink-details">

              <h3>{item.name}</h3>

              <p>Fresh, chilled and full of flavour.</p>

              <div className="cooldrink-footer">

                <h4>₹{item.price}</h4>

                <button
                  className="cooldrink-btn"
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

export default CoolDrinks;