import React from 'react';
import './instagrampages.css';
import profilePic from '../../../assets/myprofile.jpg';

const InstagramPages = () => {
  const instagramUrl = "https://www.instagram.com/zaymakarki/";

  return (
    <div className="instagram-container">
      <h1 className="instagram-title">
        <span className="instatitle">Life Beyond</span> Code
      </h1>

      <div className="instagram-balloons">
        <div className="instagram-balloon">
          <img src={profilePic} alt="Profile" className="profile-pic" />

          <div className="instagram-username">@zaymakarki</div>

          <p className="instagram-text">
            Beyond software development, I enjoy sharing moments from my life
            through travel, music, and content creation. This space reflects
            the creative side of who I am.
          </p>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-button"
          >
            Visit My Instagram
          </a>
        </div>
      </div>
    </div>
  );
};

export default InstagramPages;