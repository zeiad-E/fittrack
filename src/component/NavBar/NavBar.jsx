import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import style from './NavBar.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={style.NavBar}>
      <div className={style.logo}>
        <FontAwesomeIcon icon={faDumbbell} className={style.icon} />
        FitTrack
      </div>
      
      <button 
        className={style.menuButton} 
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>
      
      <div className={`${style.container} ${isMenuOpen ? style.active : ''}`}>
        <div>Feature</div>
        <div>Testimonials</div>
        <div>pricing</div>
        <div><button className={style.signButton}>Sign Up</button></div>
      </div>
    </nav>
  );
}
