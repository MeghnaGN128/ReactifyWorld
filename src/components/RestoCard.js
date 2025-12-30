import React from "react";

export default function RestoCard({ food }) {
  return (
    <div className="card">
      <div className="card-img">
        <img src={food.image} alt={food.name} />
      </div>
      <div className="card-details">
        <h2>{food.name}</h2>
        <div className="rating">{food.rating}</div>
        <p className="price">₹{food.price} for two</p>
        <p className="delivery-time">{food.deliveryTime}</p>
        <p className="cuisines">{food.cuisines.join(", ")}</p>
      </div>
    </div>
  );
}
