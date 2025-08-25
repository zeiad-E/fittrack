import React from 'react'
import style from './Footer.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeartPulse } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.topRow}>
        <div className={style.logoSection}>
          {/* <FontAwesomeIcon icon={faHeartPulse} className={style.logoIcon} /> */}
          <span className={style.logoText}><FontAwesomeIcon icon={faHeartPulse} className={style.logoIcon} />  FitTrack</span>
          <div className={style.tagline}>Your fitness journey, optimized.</div>
        </div>
        <nav className={style.navLinks}>
          <a href="#">About Us</a>
          <a href="#">Blog</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </nav>
      </div>
      <hr className={style.divider} />
      <div className={style.copyright}>
        © 2023 FitTrack. All rights reserved.
      </div>
    </footer>
  );
}
