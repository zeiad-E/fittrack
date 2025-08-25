import React from 'react';
import style from './GetStarted.module.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function GetStarted() {
  return (
    <section className={style.getStartedSection}>
      <div className={style.container}>
        <h2>Ready to Level Up Your Fitness?</h2>
        <p>Join thousands of athletes who are transforming their fitness journey with FitTrack.</p>
        <form className={style.form}>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Get Started</button>
        </form>
        <div className={style.socialIcons}>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaYoutube /></a>
        </div>
      </div>
    </section>
  );
}
