import React, { useState } from "react";
import "./noiseReductionPage.css";

import noiseGui from "../../../assets/noise1.png";
import noiseWave from "../../../assets/noise2.png";

const NoiseReductionPage = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="noisePage">
      <h1 className="noiseTitle">
        <span className="noiseWhiteText">Audio Noise Reduction</span>{" "}
        <span className="noiseGrayText">using FFT</span>
      </h1>

      <div className="noiseLowerSection">
        <div className="noiseImages">
          <img
            src={noiseGui}
            alt="Noise Reduction Application Interface"
            className="noiseImageSmall"
            onMouseEnter={() => setHovered("gui")}
            onMouseLeave={() => setHovered(null)}
            style={{
              transform:
                hovered === "gui"
                  ? "translateX(320px)"
                  : hovered === "wave"
                  ? "translateX(320px)"
                  : "translateX(0)",
              zIndex: hovered ? 2 : 1,
            }}
          />

          <img
            src={noiseWave}
            alt="Original and Cleaned Signal Comparison"
            className="noiseImageSmall"
            onMouseEnter={() => setHovered("wave")}
            onMouseLeave={() => setHovered(null)}
            style={{
              transform:
                hovered === "wave"
                  ? "translateX(-320px)"
                  : hovered === "gui"
                  ? "translateX(-320px)"
                  : "translateX(0)",
              zIndex: hovered ? 2 : 1,
            }}
          />
        </div>

        <div className="noiseDescription">
          <div className="noiseDescriptionCard">
            <h2>Noise Reduction & Audio Processing</h2>

            <p>
              This project focuses on digital signal processing techniques for
              reducing background noise in audio recordings. It uses Fast Fourier
              Transform (FFT) to analyze audio in the frequency domain, applies
              frequency-based filtering to suppress noise components, and
              reconstructs the cleaned signal using Inverse FFT. The system also
              supports real-time microphone input, making the project focused on
              signal processing and algorithm design rather than interface
              development.
            </p>

            <div className="noiseBubbles">
              <div>Python</div>
              <div>FFT</div>
              <div>IFFT</div>
              <div>Digital Signal Processing</div>
              <div>NumPy</div>
              <div>PyQt5</div>
              <div>Matplotlib</div>
              <div>Real-Time Audio</div>
              <div>SNR Analysis</div>
            </div>
          </div>

          <div className="noiseButtons">

            <a
            href="https://github.com/zaymaa/sinyallerProjeZayma"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Repository
          </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoiseReductionPage;