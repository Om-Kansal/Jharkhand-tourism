import React from "react";

const Card = ({ image, name, modelUrl }) => {
  const openModel = () => {
    console.log(modelUrl);
    window.open(modelUrl, "_blank"); 
  };

  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />
      <h3>{name}</h3>
      <div className="card-buttons">
        <button className="btn" onClick={openModel}>
          360 View
        </button>
        <button className="btn">Plan Journey</button>
      </div>
    </div>
  );
};

export default Card;
