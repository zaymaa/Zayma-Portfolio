import React from "react";
import "./aiLevelGeneratorPage.css";

import level1 from "../../../assets/level1.png";
import level2 from "../../../assets/level2.png";
import level3 from "../../../assets/level3.png";

const AILevelGeneratorPage = () => {
  return (
    <div className="rennesAppPage">
      <h1 className="rennesTitle">
        <span className="levelOrangeText">AI Level</span>{" "}
        <span className="whiteText">Generator</span>
      </h1>

      <div className="rennesStickySection">
        <div className="firstImageWrapper">
          <img src={level1} alt="AI Level Generator Game Screen" className="rennesImage" />
        </div>

        <div className="secondImageWrapper">
          <img src={level2} alt="Generated Level Layout" className="rennesImage" />
        </div>

        <div className="thirdImageWrapper">
          <img src={level3} alt="GA and PSO Optimization Flow" className="rennesImage" />
        </div>
      </div>

      <div className="levelLowerDescription">
        <div className="levelDescriptionCard">
          <h2>AI Level Generator</h2>

          <p>
            This project focuses on procedural game level generation using a
            hybrid optimization approach that combines Genetic Algorithms and
            Particle Swarm Optimization. The system automatically generates
            obstacle layouts, evaluates them with a custom fitness function,
            and optimizes their positions and movement behavior to create
            playable, balanced, and challenging levels. The main focus of the
            project is the design of evolutionary optimization logic, fitness
            evaluation, and dynamic level generation rather than manual level
            design.
          </p>

          <div className="levelSmallBubbles">
            <div>Python</div>
            <div>Pygame</div>
            <div>Genetic Algorithm</div>
            <div>Particle Swarm Optimization</div>
            <div>Fitness Function</div>
            <div>Procedural Generation</div>
            <div>Optimization</div>
            <div>Game AI</div>
            <div>JSON</div>
          </div>
        </div>

        <div className="levelButtons">
          <a
            href="https://github.com/zaymaa/aiLevelGenerator"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Repository
          </a>
        </div>
      </div>
    </div>
  );
};

export default AILevelGeneratorPage;