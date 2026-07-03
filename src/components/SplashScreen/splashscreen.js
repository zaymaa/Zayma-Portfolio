import React, { useEffect, useState } from "react";
import "./splashscreen.css";
import logo from "../../assets/z.png";

const SplashScreen = ({ onFinish }) => {
  const [animate, setAnimate] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [flyLogo, setFlyLogo] = useState(false);

  useEffect(() => {
    setAnimate(true); // ışın animasyonu başlat

    // 1. Logo Navbar'a uçsun
    const flyTimer = setTimeout(() => {
      setFlyLogo(true);
    }, 1200); // ışın yayılmaya başladıktan 1.2s sonra

    // 2. Tüm ekranı kapat
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onFinish(); // ana sayfa aç
      }, 800); // fadeOut süresi
    }, 1800);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(fadeTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`splashScreen ${animate ? "animate" : ""} ${
        fadeOut ? "fadeOut" : ""
      }`}
    >
      <img
        src={logo}
        alt="Logo"
        className={`splashLogo ${flyLogo ? "flyToNavbar" : ""}`}
      />
    </div>
  );
};

export default SplashScreen;
