
import React from "react";
import "./Veg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const nonVegItems = [
    {
      id: 101,
      name: "Chicken Biryani",
      price: 220,
      quantity: "1 Plate",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGb4GlhonJ7KfUeJ_xEd2nEx9BJwmtQVeXysB-9weBg&s=10"
    },
    {
      id: 102,
      name: "Mutton Biryani",
      price: 320,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
      id: 103,
      name: "Chicken 65",
      price: 180,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 104,
      name: "Chicken Curry",
      price: 200,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 105,
      name: "Butter Chicken",
      price: 260,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 106,
      name: "Tandoori Chicken",
      price: 280,
      quantity: "Half Plate",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 107,
      name: "Chicken Tikka",
      price: 240,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 108,
      name: "Fish Fry",
      price: 180,
      quantity: "2 Pieces",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 109,
      name: "Fish Curry",
      price: 200,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500"
    },
    {
      id: 110,
      name: "Prawns Fry",
      price: 280,
      quantity: "200g",
      image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500"
    },
    {
      id: 111,
      name: "Prawns Biryani",
      price: 300,
      quantity: "1 Plate",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy2weDfdjoFltYDBCEUwOvooRgB1UBjS2pguQlEqyIWw&s=10"
    },
    {
      id: 112,
      name: "Egg Biryani",
      price: 150,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
    },
    {
      id: 113,
      name: "Egg Curry",
      price: 120,
      quantity: "2 Eggs",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 114,
      name: "Chicken Fried Rice",
      price: 180,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 115,
      name: "Chicken Noodles",
      price: 170,
      quantity: "1 Plate",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"
    },
    {
      id: 116,
      name: "Mutton Curry",
      price: 300,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500"
    },
    {
      id: 117,
      name: "Chicken Lollipop",
      price: 220,
      quantity: "6 Pieces",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500"
    },
    {
      id: 118,
      name: "Chilli Chicken",
      price: 200,
      quantity: "250g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 119,
      name: "Chicken Shawarma",
      price: 130,
      quantity: "1 Roll",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
    },
    {
      id: 120,
      name: "Grilled Chicken",
      price: 350,
      quantity: "Half Chicken",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9rOqaW4OwfrqbFY_i6VPoux9hwOLZ1F93Gweau1nTeA&s=10"
    }
  ];

  const dispatch = useDispatch();

  return (
    <div className="veg-container">

      <ToastContainer position="top-right" autoClose={3000} />

      <div className="veg-grid">

        {nonVegItems.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image">

              <img src={item.image} alt={item.name} />

              <span className="fresh-badge">Popular</span>

            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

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
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;
