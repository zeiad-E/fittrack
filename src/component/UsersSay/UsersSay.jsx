import React from 'react';
import style from './UsersSay.module.css';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    quote: "This app completely transformed my fitness journey. The personalized workouts and nutrition plans helped me lose 20 pounds in just 3 months!",
    name: "Sarah J.",
    role: "Fitness Enthusiast",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 5
  },
  {
    id: 2,
    quote: "As a personal trainer, I recommend this app to all my clients. The exercise library and form videos are top-notch.",
    name: "Michael T.",
    role: "Certified Trainer",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5
  },
  {
    id: 3,
    quote: "The community challenges keep me motivated. I've made friends and achieved goals I never thought possible!",
    name: "Emily R.",
    role: "Yoga Instructor",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5
  },
  {
    id: 4,
    quote: "The progress tracking is incredible. Seeing my strength and endurance improve keeps me coming back for more.",
    name: "David K.",
    role: "Marathon Runner",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 4
  },
  {
    id: 5,
    quote: "I love the variety of workouts. From HIIT to yoga, there's always something new to try. Never gets boring!",
    name: "Priya M.",
    role: "Fitness Blogger",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5
  },
  {
    id: 6,
    quote: "The nutrition tracking is a game-changer. It's helped me understand my macros and make better food choices.",
    name: "James L.",
    role: "Health Coach",
    image: "https://randomuser.me/api/portraits/men/63.jpg",
    rating: 4
  }
];

const StarRating = ({ rating }) => {
  return (
    <div className={style.stars}>
      {[...Array(5)].map((_, i) => (
        <FaStar 
          key={i} 
          className={`${style.star} ${i < rating ? style.filled : ''}`} 
        />
      ))}
    </div>
  );
};

export default function UsersSay() {
  return (
    <section className={style.usersSay} id="testimonials">
      <div className={style.header}>
        <h2>Trusted by Fitness Enthusiasts Worldwide</h2>
        <p>Join thousands of users who have transformed their health and fitness journey with our comprehensive platform</p>
      </div>
      
      <div className={style.testimonials}>
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className={style.testimonialCard}>
            <p className={style.quote}>{testimonial.quote}</p>
            <div className={style.clientInfo}>
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className={style.clientImage}
                loading="lazy"
              />
              <div className={style.clientDetails}>
                <StarRating rating={testimonial.rating} />
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
