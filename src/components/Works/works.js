import React, { useState, useRef, useEffect } from "react";
import { Element } from "react-scroll";
import { useNavigate } from "react-router-dom";
import "./works.css";

import rennesApp from "../../assets/rennesApp.png";
import agentSimulator from "../../assets/ajan.png";
import nimGame from "../../assets/nim.png";
import level from "../../assets/level.png";
import vision from "../../assets/vision.png";
import noiseReduction from "../../assets/noiseReduction.png";

const images = [
  rennesApp,
  agentSimulator,
  nimGame,
  level,
  vision,
  noiseReduction,
];

const projectLinks = [
  "/rennes-app",
  "/ai-agent-simulator",
  "/nim-game",
  "/ai-level-generator",
  "/computer-vision-toolkit",
  "/noise-reduction",
];

const getSlideSpacing = () => (window.innerWidth <= 768 ? 170 : 220);

const Works = () => {
  const [index, setIndex] = useState(4);
  const [slideSpacing, setSlideSpacing] = useState(getSlideSpacing);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const carouselRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setSlideSpacing(getSlideSpacing());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const diff = e.clientX - startX;

    if (diff > 50) {
      prev();
      setIsDragging(false);
    } else if (diff < -50) {
      next();
      setIsDragging(false);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;

    const diff = e.touches[0].clientX - startX;

    if (diff > 50) {
      prev();
      setIsDragging(false);
    } else if (diff < -50) {
      next();
      setIsDragging(false);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleImageClick = (i) => {
    const offset = (i - index + images.length) % images.length;

    if (offset === 2) {
      navigate(projectLinks[i], { state: { scrollTop: 0 } });
      window.scrollTo(0, 0);
    }
  };

  return (
    <Element name="works" className="worksSection">
      <section id="works">
        <h2 className="worksTitle">
          <span className="highlight">My</span> Projects
        </h2>

        <p className="worksDesc">
          A selection of projects that reflect my passion for building practical software solutions and continuously learning new technologies.
        </p>

        <div
          className="carousel"
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button className="navBtn left" onClick={prev}>
            ‹
          </button>

          <div className="carouselWrapper">
            {images.map((img, i) => {
              const offset = (i - index + images.length) % images.length;
              const translateX = (offset - 2) * slideSpacing;
              const scale = offset === 2 ? 1.2 : 1;
              const opacity = offset === 2 ? 1 : 0.5;

              return (
                <img
                  key={i}
                  src={img}
                  alt={`Project ${i + 1}`}
                  className="carouselImg"
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    zIndex: offset === 2 ? 2 : 1,
                    cursor: offset === 2 ? "pointer" : "default",
                  }}
                  onClick={() => handleImageClick(i)}
                  draggable={false}
                />
              );
            })}
          </div>

          <button className="navBtn right" onClick={next}>
            ›
          </button>
        </div>
      </section>
    </Element>
  );
};

export default Works;
