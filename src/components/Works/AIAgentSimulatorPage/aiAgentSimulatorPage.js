import React from "react";
import "./aiAgentSimulatorPage.css";

import agent1 from "../../../assets/ajan1.png";
import agent2 from "../../../assets/ajan2.png";
import agent3 from "../../../assets/ajan3.png";

const AIAgentSimulatorPage = () => {
  return (
    <div className="rennesAppPage">
      <h1 className="rennesTitle">
        <span className="aiPurpleText">AI Agent</span>
        <span className="whiteText"> Simulator</span>
      </h1>

      <div className="rennesStickySection">
        <div className="firstImageWrapper">
          <img src={agent1} alt="Agent Simulator" className="rennesImage" />
        </div>

        <div className="secondImageWrapper">
          <img src={agent2} alt="Simulation" className="rennesImage" />
        </div>

        <div className="thirdImageWrapper">
          <img src={agent3} alt="Performance Analysis" className="rennesImage" />
        </div>
      </div>

      <div className="aiLowerDescription">

        <div className="aiDescriptionCard">

          <h2>AI Agent Performance Simulator</h2>

          <p>
            This project explores the implementation of core intelligent agent
            architectures in artificial intelligence. It simulates and compares
            Reflex, Model-Based, Goal-Based, and Utility-Based agents within the
            same environment, allowing their behaviors, decision-making
            processes, and overall performance to be analyzed in real time.
            The primary focus of the project is the design and implementation
            of AI algorithms rather than user interface development.
          </p>

          <div className="aiSmallBubbles">
            <div>React</div>
            <div>JavaScript</div>
            <div>AI Agents</div>
            <div>Algorithms</div>
            <div>Simulation</div>
            <div>Decision Making</div>
            <div>Performance Analysis</div>
          </div>

        </div>

        <div className="aiButtons">

          <a
            href="https://agent-simulator-zayma.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open App
          </a>

          <a
            href="https://github.com/zaymaa/agentSimulator"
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

export default AIAgentSimulatorPage;