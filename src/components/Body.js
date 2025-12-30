import React from "react";
import Card from "./RestoCard";

const foodData = [
  {
    id: 1,
    name: "Karama",
    rating: 4.5,
    price: 400,
    deliveryTime: "45-55 mins",
    cuisines: ["Arabian", "Biryani", "Desserts", "Mughlai", "North Indian"],
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/zkmllj0yelzt0wt4bpey"
  },
  {
    id: 2,
    name: "Hotel Aditya (Malabalshimipuram)",
    rating: 4.6,
    price: 300,
    deliveryTime: "30-35 mins",
    cuisines: ["South Indian", "Biryani"],
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/wmzwx3rr0pcp8jl12lw0"
  },
  {
    id: 3,
    name: "Halli Jonne Biryani",
    rating: 4.6,
    price: 300,
    deliveryTime: "30-35 mins",
    cuisines: ["South Indian", "Biryani"],
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/kftl22zuzzkzsxah50xw"
  },
  {
    id: 4,
    name: "Sri Krishna Vaikhaya",
    rating: 4.5,
    price: 250,
    deliveryTime: "35-40 mins",
    cuisines: ["South Indian", "Chinese", "North Indian", "Chaat", "Beverages", "Ice Cream", "Desserts"],
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/pb8dgujkqqnlcrschanu"
  },
  {
    id: 5,
    name: "New Udayi Garden Veg",
    rating: 4.5,
    price: 300,
    deliveryTime: "35-40 mins",
    cuisines: ["South Indian", "Biryani", "Chinese"],
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/qiqlb3w8usp1wnew1llm"
  },
  {
    id: 6,
    name: "FoodHub Special",
    rating: 4.4,
    price: 350,
    deliveryTime: "40-45 mins",
    cuisines: ["Indian", "Continental", "Desserts"],
    image: "https://blog.foodhub.com/wp-content/uploads/2025/02/Best-takeaway-offers-near-me-%E2%80%93-save-big-on-meal-deals.jpg"
  }
];

export default function Body() {
  return (
    <main className="body">
      <div className="top-rated-section">
        <h3 className="section-title">Top rated</h3>
        <div className="food-items">
          {foodData.map((food) => (
            <Card key={food.id} food={food} />
          ))}
        </div>
      </div>
    </main>
  );
}
