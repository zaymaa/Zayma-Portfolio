import React, { useState } from 'react';
import './navbar.css';
import logo from '../../assets/z.png';
import { Link } from 'react-scroll';
import { useLocation, useNavigate } from 'react-router-dom';
import menu from '../../assets/menu.png';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isSubPage = location.pathname !== '/';

  const handleClick = () => setShowMenu(false);

  const handleNavClick = (section) => {
    handleClick();
    if (isSubPage) {
      navigate(`/?scrollTo=${section}`);
    }
  };

  const handleContactClick = () => {
    handleClick();
    if (isSubPage) {
      navigate('/?scrollTo=contact');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = () => {
    handleClick();
    if (isSubPage) {
      navigate('/?scrollTo=intro');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    { section: 'intro', label: 'Home' },
    { section: 'skills', label: 'About' },
    { section: 'works', label: 'Portfolio' },
    { section: 'clients', label: 'Skills' },
  ];

  const scrollOffsets = {
    intro: -100,
    skills: -100,
    clients: -50,
    works: -50,
    contact: -50,
  };

  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="logo" onClick={handleLogoClick} />

      <div className="desktopMenu">
        {isSubPage ? (
          navItems.map(({ section, label }) => (
            <span
              key={section}
              className="desktopMenuListItem"
              onClick={() => handleNavClick(section)}
            >
              {label}
            </span>
          ))
        ) : (
          navItems.map(({ section, label }) => (
            <Link
              key={section}
              activeClass="active"
              to={section}
              spy={true}
              smooth={true}
              offset={scrollOffsets[section]}
              duration={500}
              className="desktopMenuListItem"
            >
              {label}
            </Link>
          ))
        )}
      </div>

      <button className="desktopMenuBtn" onClick={handleContactClick}>
        Contact Me
      </button>

      <img
        src={menu}
        alt="Menu"
        className="mobMenu"
        onClick={() => setShowMenu(!showMenu)}
      />
      <div className="navMenu" style={{ display: showMenu ? 'flex' : 'none' }}>
        {isSubPage ? (
          <>
            {navItems.map(({ section, label }) => (
              <span
                key={section}
                className="listItem"
                onClick={() => handleNavClick(section)}
              >
                {label}
              </span>
            ))}
            <span className="listItem" onClick={handleContactClick}>
              Contact
            </span>
          </>
        ) : (
          <>
            {navItems.map(({ section, label }) => (
              <Link
                key={section}
                activeClass="active"
                to={section}
                spy={true}
                smooth={true}
                offset={scrollOffsets[section]}
                duration={500}
                className="listItem"
                onClick={handleClick}
              >
                {label}
              </Link>
            ))}
            <Link
              activeClass="active"
              to="contact"
              spy={true}
              smooth={true}
              offset={scrollOffsets.contact}
              duration={500}
              className="listItem"
              onClick={handleClick}
            >
              Contact
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
