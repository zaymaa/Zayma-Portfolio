import React from 'react';
import './cvpages.css';

const educationData = [
    { title: "Saint Jean / Foch Middle School", location: "L'Aigle, France", year: "2015-2018" },
    { title: "Seyide Daloglu Anatolian High School", location: "Kayseri, Turkey", year: "2018-2021" },
    { title: "Ondokuz Mayis University", location: "Samsun, Turkey", year: "2021-Present" }
];

const workData = [
    { title: "Full Stack Web Developer (Intern)", location: "Snowpact, Paris, France", year: "Jul 2025 - Sep 2025" },
    { title: "Freelance Software Developer", location: "Remote / Worldwide", year: "Present" }
    
];

const CVPages = () => {

    return (
        <div className="cvPage">
            {/* 🎓 Education */}
            <h1 className="cvTitle"><span className="highlight">My Education</span> Timeline</h1>
            <div className="horizontalTimeline">
                <div className="timelineLine"></div>
                {educationData.map((edu, index) => (
                    <div className="timelineItem" key={index}>
                        <div className="timelineDot"></div>
                        <div className="contentBox">
                            <h2 className="schoolTitle">{edu.title}</h2>
                            <p className="schoolLocation">{edu.location}</p>
                            <p className="schoolYear">{edu.year}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* 💼 Work Experience */}
            <h1 className="cvTitle" style={{ marginTop: '80px' }}><span className="highlight">Work</span> Experience</h1>
            <div className="horizontalTimeline compact">
                <div className="timelineLine"></div>
                {workData.map((work, index) => (
                    <div className="timelineItem" key={index}>
                        <div className="timelineDot"></div>
                        <div className="contentBox">
                            <h2 className="schoolTitle">{work.title}</h2>
                            <p className="schoolLocation">{work.location}</p>
                            <p className="schoolYear">{work.year}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default CVPages;
