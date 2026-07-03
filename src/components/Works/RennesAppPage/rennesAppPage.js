import React, { useState } from "react";
import "./rennesAppPage.css";
import rennes1 from "../../../assets/rennes1.png";
import rennes2 from "../../../assets/rennes2.png";
import rennes3 from "../../../assets/rennes3.png";
import rennes4 from "../../../assets/rennes4.png";


const RennesAppPage = () => {
    const [hovered, setHovered] = useState(null); // "rennes3" veya "rennes4"

    return (
        <div className="rennesAppPage">
            <h1 className="rennesTitle">
                <span className="blueText">Rennes School</span>{" "}
                <span className="whiteText">App</span>
            </h1>

            {/* Üst Bölüm */}
            <div className="rennesStickySection">
                <div className="firstImageWrapper">
                    <img src={rennes1} alt="Rennes 1" className="rennesImage" />
                </div>
                <div className="secondImageWrapper">
                    <img src={rennes2} alt="Rennes 2" className="rennesImage" />
                </div>
            </div>

            {/* Alt Bölüm */}
            <div className="rennesLowerSection">
                <div className="lowerImages">
                    <img
                        src={rennes3}
                        alt="Rennes 3"
                        className="rennesImageSmall"
                        onMouseEnter={() => setHovered("rennes3")}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            transform:
                                hovered === "rennes3"
                                    ? "translateX(320px)"
                                    : hovered === "rennes4"
                                        ? "translateX(320px)"
                                        : "translateX(0)",
                            zIndex: hovered ? 2 : 1,
                        }}
                    />
                    <img
                        src={rennes4}
                        alt="Rennes 4"
                        className="rennesImageSmall"
                        onMouseEnter={() => setHovered("rennes4")}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            transform:
                                hovered === "rennes4"
                                    ? "translateX(-320px)"
                                    : hovered === "rennes3"
                                        ? "translateX(-320px)"
                                        : "translateX(0)",
                            zIndex: hovered ? 2 : 1,
                        }}
                    />
                </div>

                <div className="lowerDescription">
                    <div className="descriptionContainer">
                        {/* İlk balon */}
                        <div className="descriptionBubble">
                            <h2>Rennes School App</h2> {/* başlık burada */}
                            <p>
                                This application is a demo school app I developed during my internship at{' '}
                                <a
                                    href="https://www.snowpact.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="addressLink"
                                >
                                    Snowpact, France
                                </a>. It was created as a prototype for an application competition.
                            </p>

                            <div className="smallBubbles">
                                <div className="smallBubble">React</div>
                                <div className="smallBubble">JavaScript</div>
                                <div className="smallBubble">CSS</div>
                                <div className="smallBubble">HTML</div>
                            </div>
                        </div>

                        {/* İkinci balon (alt balon) */}
                        <div className="demoBubble">
                            <a
                                href="https://rennes-school-app-react.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="demoLink"
                            >
                                Open the Demo App
                            </a>
                        </div>

                    </div>

                </div>



            </div>
        </div>
    );
};

export default RennesAppPage;