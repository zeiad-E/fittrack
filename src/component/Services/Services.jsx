import React from 'react';
import style from './Services.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDumbbell, 
  faChartLine, 
  faUsers,
  faHeartbeat,
  faUtensils,
  faMobileAlt
} from '@fortawesome/free-solid-svg-icons';

const services = [
  {
    icon: faDumbbell,
    title: 'Personalized Workouts',
    description: 'AI-powered workout plans tailored to your goals, fitness level, and available equipment.'
  },
  {
    icon: faChartLine,
    title: 'Performance Analytics',
    description: 'Comprehensive tracking to monitor your progress and optimize your training with detailed insights.'
  },
  {
    icon: faUsers,
    title: 'Community Challenges',
    description: 'Join competitions, share achievements, and stay motivated with our active fitness community.'
  },
  {
    icon: faHeartbeat,
    title: 'Health Monitoring',
    description: 'Track vital health metrics and receive personalized recommendations for better results.'
  },
  {
    icon: faUtensils,
    title: 'Nutrition Plans',
    description: 'Custom meal plans and nutrition guidance to complement your fitness journey.'
  },
  {
    icon: faMobileAlt,
    title: 'Mobile Access',
    description: 'Access your fitness plan anytime, anywhere with our mobile-friendly platform.'
  }
];

export default function Services() {
  return (
    <section className={style.services} id="services">
      <h2>Our Services</h2>
      <div className={style.servicesGrid}>
        {services.map((service, index) => (
          <div key={index} className={style.serviceCard}>
            <div className={style.iconContainer}>
              <FontAwesomeIcon icon={service.icon} className={style.icon} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
