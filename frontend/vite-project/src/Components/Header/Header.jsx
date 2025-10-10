import React from 'react';
import './Header.css';

function Header() {
  return (
    <section className='nav-bg'>
      <div className='nav-bar'>
        <div className='nav-logo'>
          <a href=""><img src="./swipe-bottom.svg" alt=""/></a>
        </div>
        <div className='nav-links'>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Team</a>
          <a href="#">FAQ</a>
          <a href="#">FeedBack</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>
        <div>
          <button className='nav-but'>Buy Now</button>
        </div>
      </div>
      <div className='nav-content'>
        <div className='zindex'>
          <div className='nav-text'>Accessible way to start your business</div>
          <div className='nav-def'>Simple. Customizable. Stylish.</div>
          <div><button className='nav-but-getdemo'>Get demo for free</button></div>
          <div className='nav-links-img'>
            <div className='nav-link'>
              <div className='nav-red'/>
              <a href="#">WATH FULL VIDEO</a>
            </div>
            <div className='nav-img'>
              <a href=""><img src="./instagram.svg" alt="" /></a>
              <a href=""><img src="./twitter.svg" alt="" /></a>
              <a href=""><img src="./facebook.svg" alt="" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className='ww2'>
        <img src="./swipe-bottom.svg" alt="" />
        <img src="./webflow-bottom.svg" alt="" />
        <img src="./swipe-bottom.svg" alt="" />
        <img src="./webflow-bottom.svg" alt="" />
      </div>
    </section>
    
  );
}

export default Header;