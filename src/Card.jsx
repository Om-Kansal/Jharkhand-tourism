import React from 'react'

const Card = ({image, name, id}) => {
  return (
    <div className="card" key={id}>
      <img src={image} alt={name} className="card-image" />
      <h3>{name}</h3>
      <div className="card-buttons">
        <button className="btn">AR/VR View</button>
        <button className="btn">Plan Journy</button>
      </div>
    </div>
  )
}

export default Card