import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Hero.css';

const Hero = () => {
  const [profile, setProfile] = useState(null);
  const containerRef = useRef(null);

  useGSAP(() => {
    // Left side
    gsap.from('.hero-name-container', {
      opacity: 0,
      x: -50,
      duration: 1,
      delay: 0.2,
      ease: "power2.out"
    });

    // Right side
    gsap.from('.hero-titles', {
      opacity: 0,
      x: 50,
      duration: 0.8,
      delay: 0.4,
      ease: "power2.out"
    });

    // Scroll indicator
    gsap.from('.scroll-indicator', {
      opacity: 0,
      duration: 1,
      delay: 2,
      ease: "power2.out"
    });
  }, { scope: containerRef });

  useEffect(() => {
    fetch('http://localhost:5000/api/public/heros')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setProfile(data[0]);
        }
      })
      .catch(err => console.error('Failed to fetch Hero data:', err));
  }, []);

  // Helper to neatly render multiline strings saved via textarea
  const renderText = (text, fallback) => {
    const content = text || fallback;
    return content.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i !== content.split('\n').length - 1 && <br/>}
      </React.Fragment>
    ));
  };

  const [jobTitleIndex, setJobTitleIndex] = useState(0);
  const titles = ['ML ENGINEER', 'DATA ANALYST', 'BUSINESS ANALYST'];
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);

  useEffect(() => {
    gsap.fromTo([textRef1.current, textRef2.current], 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 0.5 }
    );
  }, [jobTitleIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setJobTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000); // Change text every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section section-container" ref={containerRef}>
      <div className="hero-content">
        <div className="hero-name-container">
          <h1 className="hero-name" style={{ fontSize: '6rem' }}>
            {renderText(profile?.heroName, 'Muppala\nCharan Kumar')}
          </h1>
        </div>



        <div className="hero-right-content">
          <div className="hero-titles">
            <div className="title-group hover-magnetic">
              <h2 className="title-outline">{profile?.heroTitle1 || 'WEB'}</h2>
              <h2 className="title-outline text-dim">{profile?.heroSubtitle1 || 'DEVELOPER'}</h2>
            </div>
            <div className="ampersand">&</div>
            <div className="title-group hover-magnetic">
              <h2 
                ref={textRef1}
                className="title-filled"
                style={{ minWidth: '350px', display: 'inline-block' }}
              >
                {titles[jobTitleIndex].split(' ')[0]} {/* First word */}
              </h2>
              <h2 
                ref={textRef2}
                className="title-outline text-dim"
                style={{ minWidth: '350px', display: 'inline-block' }}
              >
                {titles[jobTitleIndex].split(' ').slice(1).join(' ')} {/* Rest of words */}
              </h2>
            </div>
          </div>


        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
