import React from 'react';
import './skills.css';
import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';
import { useNavigate } from 'react-router-dom';


const Skills = () => {
    const navigate = useNavigate();

    // CV sayfasına git
    const goToCVPages = () => {
        navigate('/cvpages');
    }

    // Instagram sayfasına git
    const goToInstagramPages = () => {
        navigate('/instagram');
    }

    return (
        <section id='skills'>
            <span className="skillTitle">
                <span className="highlight">About</span> Me
            </span>
            <span className="skillDesc">
                I'm a Computer Engineering student passionate about software development and technology. I enjoy building projects, learning new technologies, and challenging myself through real-world applications. Beyond programming, I enjoy creating content, listening to music, and traveling. My goal is to become a Software Developer and continuously improve by building real-world applications.
            </span>

            <div className="skillBars">
                {/* CV & Past Work */}
                <div className="skillBar" onClick={goToCVPages} style={{cursor:'pointer'}}>
                    <img src={AppDesign} alt="UIDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Education & Work Experience</h2>
                        <p>Explore my education and work experience.</p>
                    </div>
                </div>

                {/* Instagram */}
                <div className="skillBar" onClick={goToInstagramPages} style={{cursor:'pointer'}}>
                    <img src={WebDesign} alt="WebDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Beyond Coding</h2>
                        <p>A glimpse into my life through travel, music, and content creation.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
