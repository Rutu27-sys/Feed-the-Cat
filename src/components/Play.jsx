import React, { useRef } from "react";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import PlayBg from "../assets/game_ui.jpg";
import "./Play.css";
import cat_body1 from "../assets/cat_body1.png";
import cat_tail1 from "../assets/cat_tail1.png";
import cat_ex1 from "../assets/cat_ex1.png";

const Play = ({onBack}) => {
  const gameAreaRef = useRef(null);
  const catRef = useRef(null);

  useGSAP(() => {

    const gameArea = gameAreaRef.current;
    const cat = catRef.current;

    const handleMouseMove = (event) => {

      const mouseX = event.clientX;

      const gameRect = gameArea.getBoundingClientRect();

     const catWidth = cat.offsetWidth; 

      const mouseXInsideGame = mouseX - gameRect.left;

      let catX = mouseXInsideGame - catWidth / 2;
      const edgeDistance = 50;
      
      const minX = edgeDistance;
      
      const maxX =  gameRect.width - catWidth - edgeDistance;
      
      catX = Math.max(minX, Math.min(catX, maxX));

      gsap.to(cat, {
        x: catX,
        duration: 0.15,
        ease: "power2.out"
      });
    };

  gameArea.addEventListener("mousemove", handleMouseMove);
  return () => {
      gameArea.removeEventListener("mousemove", handleMouseMove);
    };

  });
  return (
    
      <div
      className="Play-ui"
      ref={gameAreaRef}
    >

    
      <img
        src={PlayBg}
        alt="Feed the Cat background"
        className="Play-bg"
      />

      
      <div className="Play-ui-container">
        <button onClick={onBack}>Back to Main Menu</button>
      </div>

      <div className="Play-cat" ref={catRef}>
      
          <img
              src={cat_body1}
              className="Play-cat-body"
              alt="Cat"
          />
      
          <img
              src={cat_tail1}
              className="Play-cat-tail"
              alt=""
          />
      
      <img
              src={cat_ex1}
              className="Play-cat-ex1"
              alt=""
          />
      </div>
    </div>
    
  );
};

export default Play
