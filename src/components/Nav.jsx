import React from 'react'
import  '../styling/Nav.css'
import { useState } from 'react';
import { useEffect } from 'react';
const Nav = () => {
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // The number of pixels to scroll before the navbar moves up
      const scrollThreshold = 200; 
      const isScrolled = window.scrollY > scrollThreshold; 

      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);
  
  // Placeholder function for button clicks
  const handleButtonClick = (subheading) => {
    alert(`You clicked the "${subheading}" button!`);
  };
  return (
    // <nav className="navbar">
    //   <h1 className="main-heading">Heading1</h1>
    //   <ul className="subheadings">
    //     <li><a href="#">Subheading 1</a></li>
    //     <li><a href="#">Subheading 2</a></li>
    //   </ul>
    // </nav>


    


    <nav className={`navbar ${scrolled ? 'scroll-up' : ''}`}>
        <div className="headings">
          <img src="https://tourism.jharkhand.gov.in/app-assets/image/newlogo.png" alt="logo" />
            <h1 className="main-heading">Jharkhand</h1>
            <h3 className='sub-heading'>Experience The Real Nature</h3>
        </div>
      
      <ul className="nav-button-container">
        <li>
          <button className="nav-button" onClick={() => handleButtonClick('Subheading 1')}>
             Explore Destinations
          </button>
        </li>
        <li>
          <button className="nav-button" onClick={() => handleButtonClick('Subheading 2')}>
            Plan Your Journy
          </button>
        </li>
      </ul>
    </nav>
  



  )
}

export default Nav