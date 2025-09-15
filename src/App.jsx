import React from 'react';
import './styling/App.css';
import Header from './components/Header';
import destinations from './components/destinations';
import Card from './components/Card';
import Nav from './components/Nav';
import Accordian from './Accordians/Accordian';
import { accordionData } from './Accordians/content';


function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <Nav/>
      <Header/>

      {/* Destination Cards Section */}
      <section className="destination-section">
        <h2 className="section-title">Popular Destinations</h2>
        <div className="cards-container">
          {destinations.map(destination => (
    
            <Card 
            image={destination.image}
            name={destination.name}
            id={destination.id}
            modelUrl={destination.modelUrl}
            />


          ))}
        </div>
      </section>



      <div className="accordian">
      {accordionData.map(({title, content}) => (
        <Accordian title={title} content={content}/>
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
}

export default App;