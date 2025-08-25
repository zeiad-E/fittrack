import React from 'react';
import style from './Header.module.css';
import dashboardImg from './dashBoard.png';

export default function Header() {
  return (
    <header className={style.header}>
      <div className={style.headerContent}>
        <h1>Transform Your Fitness Journey</h1>
        <p>Track your workouts, monitor your progress, and achieve your fitness goals with our all-in-one fitness tracking platform. Join thousands of users who are already seeing results.</p>
        <button className={style.ctaButton}>Get Started for Free</button>
      </div>
      <img 
        src={dashboardImg} 
        alt="FitTrack Dashboard" 
        className={style.headerImage}
      />
    </header>
  );
}
