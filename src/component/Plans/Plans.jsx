import React from 'react'
import style from './Plans.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck  , faXmark} from '@fortawesome/free-solid-svg-icons';
export default function Plans() {
  return (
    <>
      <div className={style.header}>
        <h2>Simple, Transparent Pricing</h2>
        <p>Choose the plan that fits your needs. No hidden fees, cancel anytime.</p>
      </div>

      <div className={style.plansContainer}>
        <div className={style.plan}>
          <div className={style.child}>
            <h2>Free</h2>
            <h4><span>$0</span>/month</h4>
            <h5>Perfect for beginners</h5>
            <ul>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Basic workout tracking</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Limited analytics</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Community access</li>
              <li><FontAwesomeIcon className={style.gray} icon={faXmark} />Personalized plans</li>
              <li><FontAwesomeIcon className={style.gray} icon={faXmark} />Advanced features</li>
            </ul>
            <button className={style.getStarted}>Get Started</button>
          </div>



          <div className={`${style.child} ${style.activeClass}`}>
            <h2>Pro</h2>
            <h4><span>$9</span>/month</h4>
            <h5>For dedicated fitness enthusiasts</h5>
            <ul>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Advanced workout trackingg</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Full analytics dashboard</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Personalized workout plans</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Nutrition tracking</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Priority support</li>
            </ul>
            <button className={style.getStarted}>Get Started</button>
          </div>



          <div className={style.child}>
            <h2>Enterprise</h2>
            <h4><span>$49</span>/month</h4>
            <h5>For teams and organizations</h5>
            <ul>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Everything in Pro</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Team management</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Custom branding</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />API access</li>
              <li><FontAwesomeIcon className={style.green} icon={faCheck} />Dedicated account manager</li>
            </ul>
            <button className={style.getStarted}>Get Started</button>
          </div>

          
        </div>
        
       
      </div>
    </>
  )
}
