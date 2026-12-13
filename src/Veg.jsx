
import React from "react";
import "./Veg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function Veg() {

  const vegItems = [

    {
      id: 1,
      name: "Paneer Butter Masala",
      price: 220,
      quantity: "1 Plate",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },

    {
      id: 2,
      name: "Veg Biryani",
      price: 180,
      quantity: "1 Plate",
      category: "Biryani",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500"
    },

    {
      id: 3,
      name: "Masala Dosa",
      price: 80,
      quantity: "2 Pieces",
      category: "South Indian",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },

    {
      id: 4,
      name: "Veg Fried Rice",
      price: 140,
      quantity: "1 Plate",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },

    {
      id: 5,
      name: "Paneer Tikka",
      price: 200,
      quantity: "6 Pieces",
      category: "Starter",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
    },

    {
      id: 6,
      name: "Veg Manchurian",
      price: 150,
      quantity: "1 Plate",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },

    {
      id: 7,
      name: "Chole Bhature",
      price: 120,
      quantity: "2 Pieces",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500"
    },

    {
      id: 8,
      name: "Idli Sambar",
      price: 60,
      quantity: "4 Pieces",
      category: "South Indian",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },

    {
      id: 9,
      name: "Veg Hakka Noodles",
      price: 140,
      quantity: "1 Plate",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"
    },

    {
      id: 10,
      name: "Mushroom Masala",
      price: 190,
      quantity: "1 Plate",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1505576633757-0ac1084af824?w=500"
    },

    {
      id: 11,
      name: "Aloo Paratha",
      price: 90,
      quantity: "2 Pieces",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500"
    },

    {
      id: 12,
      name: "Pav Bhaji",
      price: 110,
      quantity: "1 Plate",
      category: "Street Food",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
    },

    {
      id: 13,
      name: "Veg Pizza",
      price: 250,
      quantity: "Medium",
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500"
    },

    {
      id: 14,
      name: "Veg Burger",
      price: 120,
      quantity: "1 Piece",
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"
    },

    {
      id: 15,
      name: "Gobi Manchurian",
      price: 130,
      quantity: "1 Plate",
      category: "Chinese",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500"
    },

    {
      id: 16,
      name: "Dal Makhani",
      price: 160,
      quantity: "1 Plate",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    },

    {
      id: 17,
      name: "Veg Momos",
      price: 100,
      quantity: "8 Pieces",
      category: "Street Food",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },

    {
      id: 18,
      name: "Puri Masala",
      price: 75,
      quantity: "2 Pieces",
      category: "South Indian",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },

    {
      id: 19,
      name: "Veg Sandwich",
      price: 90,
      quantity: "2 Pieces",
      category: "Fast Food",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },

    {
      id: 20,
      name: "Palak Paneer",
      price: 190,
      quantity: "1 Plate",
      category: "North Indian",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    }

  ];

  const dispatch = useDispatch();

  return (

    <div className="veg-container">

      <ToastContainer
        position="top-center"
        autoClose={2500}
      />

      {/* Veg Page Heading */}
      <div className="veg-heading">
        <h1>🥗 Vegetarian Food Menu</h1>
        <p>Delicious vegetarian dishes made fresh for you!</p>
      </div>

      {/* Food Products */}
      <div className="veg-grid">

        {vegItems.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image">

              <img
                src={item.image}
                alt={item.name}
              />

              <span className="fresh-badge">
                🟢 Veg
              </span>

            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p className="food-category">
                {item.category} • {item.quantity}
              </p>

              <div className="veg-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => {

                    dispatch(addToCart(item));

                    toast.success(
                      `${item.name} added to cart successfully!`
                    );

                  }}
                >
                  + Add
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Veg;
