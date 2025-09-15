import React from 'react';
import '../styling/App.css';  // Adjusted path for component folder
import Header from './Header';
import destinations from './destinations';
import Card from './Card';
import Nav from './Nav';
import Accordian from '../Accordians/Accordian';
import { accordionData } from '../Accordians/content';

const Home = () => {
  return (
    <div className="App">
      {/* Navigation and Hero Section */}
      <Nav />
      <Header />

      {/* Popular Destinations Section */}
      <section className="destination-section">
        <h2 className="section-title">Popular Destinations</h2>
        <div className="cards-container">
          {destinations.map(destination => (
            <Card 
              key={destination.id} // Always add a key when mapping
              image={destination.image}
              name={destination.name}
              id={destination.id}
              modelUrl={destination.modelUrl}
            />
          ))}
        </div>
      </section>

      {/* Accordion Section */}
      <div className="accordian">
        {accordionData.map(({ title, content }, index) => (
          <Accordian key={index} title={title} content={content} />
        ))}
      </div>

      {/* Review Form Section */}
      <section className="review-section">
        <h2 className="section-title">Share Your Experience</h2>
        <form className="review-form">
          <label htmlFor="name">Your Name:</label>
          <input type="text" id="name" name="name" />

          <label htmlFor="review">Your Review:</label>
          <textarea id="review" name="review" rows="5"></textarea>

          <button type="submit" className="btn">Submit Review</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
