import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import './App.css';
import EmilyImage from "./EmilyPhoto.jpg"

export default function App() {
  const [yesPressed, setYesPressed] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  
  // Track if the button has started moving yet
  const [hasMoved, setHasMoved] = useState(false);

  // Track position
  const [noBtnPosition, setNoBtnPosition] = useState({ top: "auto", left: "auto" });
  
  const noBtnRef = useRef(null); 

  const handleYesClick = () => {
    setYesPressed(true);
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const moveNoButton = () => {
    // 1. Mark that the button has moved so it switches to "fixed" mode
    setHasMoved(true);

    // 2. Get button dimensions
    const btnWidth = noBtnRef.current ? noBtnRef.current.offsetWidth : 100;
    const btnHeight = noBtnRef.current ? noBtnRef.current.offsetHeight : 50;

    // 3. Calculate strictly within the browser window
    const maxWidth = window.innerWidth - btnWidth - 40; // 40px buffer
    const maxHeight = window.innerHeight - btnHeight - 40;

    const randomX = Math.max(20, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(20, Math.floor(Math.random() * maxHeight));

    setNoBtnPosition({ 
      top: `${randomY}px`, 
      left: `${randomX}px`
    });
  };

  return (
    <div className="container">
      {yesPressed ? (
        <div className="card success-message">
          <h1>Yay moyta ciganka 😘😘😘</h1>
          <div className="gif-container">
            <img 
              src={EmilyImage} 
              alt="Together" 
            />
          </div>
        </div>
      ) : (
        <div className="card">
          <h1>Will you be my Valentine?</h1>
          
          <div className="button-container">
            <button
              className="yes-btn"
              style={{ transform: `scale(${yesScale})` }}
              onMouseEnter={() => setYesScale(1.5)}
              onMouseLeave={() => setYesScale(1)}
              onClick={handleYesClick}
            >
              Yes
            </button>

            <button
              ref={noBtnRef}
              className="no-btn"
              style={{ 
                // If it hasn't moved, it's just a normal button in the flexbox.
                // If it HAS moved, it becomes "fixed" to the screen.
                position: hasMoved ? 'fixed' : 'static',
                top: hasMoved ? noBtnPosition.top : 'auto', 
                left: hasMoved ? noBtnPosition.left : 'auto',
                transition: "all 0.2s ease-in-out" // Smooth gliding
              }}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
            >
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}