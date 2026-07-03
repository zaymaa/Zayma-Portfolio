import React from "react";
import "./computerVisionToolkitPage.css";

import vision1 from "../../../assets/vision1.png";
import vision2 from "../../../assets/vision2.png";
import vision3 from "../../../assets/vision3.png";
import vision4 from "../../../assets/vision4.png";

const ComputerVisionToolkitPage = () => {
  return (
    <div className="rennesAppPage">
      <h1 className="rennesTitle">
        <span className="visionGreenText">Computer Vision</span>{" "}
        <span className="whiteText">Toolkit</span>
      </h1>

      <div className="rennesStickySection">
        <div className="firstImageWrapper">
          <img src={vision1} alt="Computer Vision Toolkit Interface" className="rennesImage" />
        </div>

        <div className="secondImageWrapper">
          <img src={vision2} alt="Document Scanner Result" className="rennesImage" />
        </div>

        <div className="thirdImageWrapper">
          <img src={vision3} alt="OMR Evaluation Result" className="rennesImage" />
        </div>

        <div className="fourthImageWrapper">
          <img src={vision4} alt="Object Counting Result" className="rennesImage" />
        </div>
      </div>

      <div className="visionLowerDescription">
        <div className="visionDescriptionCard">
          <h2>Computer Vision Toolkit</h2>

          <p>
            This project is a modular computer vision application that combines
            three independent image processing pipelines: document scanning,
            optical mark recognition, and object counting. It applies core
            computer vision techniques such as contour detection, perspective
            transformation, thresholding, morphological operations, segmentation,
            and contrast enhancement to solve practical image analysis problems.
            The project focuses on algorithmic processing and modular software
            architecture rather than simple interface development.
          </p>

          <div className="visionSmallBubbles">
            <div>Python</div>
            <div>OpenCV</div>
            <div>NumPy</div>
            <div>Computer Vision</div>
            <div>Image Processing</div>
            <div>Contour Detection</div>
            <div>Perspective Transform</div>
            <div>Thresholding</div>
            <div>Segmentation</div>
            <div>OMR</div>
            <div>Object Counting</div>
            <div>Threading</div>
          </div>
        </div>

        <div className="visionButtons">
          <a
            href="https://github.com/zaymaa/computerVisionToolkit"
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

export default ComputerVisionToolkitPage;