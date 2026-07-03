import React from "react";
import "./nimGamePage.css";

import nim1 from "../../../assets/nim1.png";
import nim2 from "../../../assets/nim2.png";
import nim3 from "../../../assets/nim3.png";

const NimGamePage = () => {
  return (
    <div className="rennesAppPage">

      <h1 className="rennesTitle">
        <span className="nimGreenText">Nim Game</span>
        <span className="whiteText"> AI</span>
      </h1>

      <div className="rennesStickySection">

        <div className="firstImageWrapper">
          <img src={nim1} alt="Nim Game" className="rennesImage" />
        </div>

        <div className="secondImageWrapper">
          <img src={nim2} alt="Minimax" className="rennesImage" />
        </div>

        <div className="thirdImageWrapper">
          <img src={nim3} alt="Performance Charts" className="rennesImage" />
        </div>

      </div>

      <div className="nimLowerDescription">

        <div className="nimDescriptionCard">

          <h2>Nim Game with Minimax & Alpha-Beta Pruning</h2>

          <p>
            This project implements an AI-powered version of the classic Nim
            Game using the Minimax algorithm and Alpha-Beta Pruning. It
            compares both approaches by analyzing decision quality, execution
            time, explored nodes, and overall algorithm performance through
            interactive visualizations.
          </p>

          <div className="nimSmallBubbles">
            <div>React</div>
            <div>JavaScript</div>
            <div>Minimax</div>
            <div>Alpha-Beta</div>
            <div>Game AI</div>
            <div>Algorithms</div>
            <div>Recharts</div>
          </div>

        </div>

        <div className="nimButtons">

          <a
            href="https://nim-game-minimax-zayma.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open App
          </a>

          <a
            href="https://github.com/zaymaa/nimGame"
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

export default NimGamePage;