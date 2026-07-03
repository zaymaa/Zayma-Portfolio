import React from 'react';
import './intro.css';
import bg from '../../assets/zayma.jpg';

const Intro = () => {
    return (
        <section id="intro">
            <div className="introContent">
                <span className="hello">Hello,</span>
                <span className="introText">
                    I'm <span className="introName">ZAYMA</span> <br />Computer Engineering Student
                </span>
                <p className="introPara">Welcome to my Portfolio</p>
            </div>
            <img src={bg} alt="Profile" className="bg" />
        </section>
    );
}

export default Intro;
