import React, { useState, useEffect, useRef } from 'react';
import { MapPin, GraduationCap, Code2, Heart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './AboutMe.css';

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  const [profile, setProfile] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/public/abouts')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setProfile(data[0]);
        }
      })
      .catch(err => console.error('Failed to fetch AboutMe data:', err));
  }, []);

  useGSAP(() => {
    gsap.from('.about-image-card', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: "power2.out"
    });

    gsap.from('.about-info', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      x: 40,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out"
    });
  }, { scope: containerRef });

  const renderText = (text, fallback) => {
    const content = text || fallback;
    return content.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i !== content.split('\n').length - 1 && <br/>}
      </React.Fragment>
    ));
  };

  return (
    <section id="about" className="about-section section-container" ref={containerRef}>
      <div className="about-content">
        {/* Left: Portrait Card */}
        <div className="about-image-card">
          <div className="about-image-inner">
            <img 
              src={profile?.aboutImage || "/assets/pro.png"} 
              alt="Muppala Charan Kumar" 
              className="about-portrait" 
            />
          </div>
        </div>

        {/* Right: Info */}
        <div className="about-info">
          <span className="about-label">ABOUT ME</span>
          <h2 className="about-heading">
            {profile?.aboutHeading ? renderText(profile.aboutHeading, '') : (
              <>Passionate about <span className="accent-text">Data & Code</span></>
            )}
          </h2>

          <p className="about-description">
            {renderText(profile?.aboutDescription1, 'Computer Science Engineering student specializing in Data Analytics, Data Science, Machine Learning, and Web Development. Experienced in building interactive dashboards, developing intelligent models, and creating full-stack applications that transform data into actionable insights.')}
          </p>

          <p className="about-description-secondary">
            {renderText(profile?.aboutDescription2, "Strong focus on problem-solving and delivering efficient, user-centric digital solutions. Passionate about analyzing complex datasets, designing scalable machine learning systems, and building responsive web applications that turn ideas into impactful results.")}
          </p>

          <div className="about-info-grid">
            <div className="info-card">
              <MapPin size={18} className="info-card-icon" />
              <div>
                <span className="info-card-label">LOCATION</span>
                <span className="info-card-value">{profile?.aboutLocation || 'India'}</span>
              </div>
            </div>
            <div className="info-card">
              <GraduationCap size={18} className="info-card-icon" />
              <div>
                <span className="info-card-label">DEGREE</span>
                <span className="info-card-value">{profile?.aboutDegree || 'B.Tech CSE'}</span>
              </div>
            </div>
            <div className="info-card">
              <Code2 size={18} className="info-card-icon" />
              <div>
                <span className="info-card-label">FOCUS</span>
                <span className="info-card-value">{profile?.aboutFocus || 'Full-Stack & ML'}</span>
              </div>
            </div>
            <div className="info-card">
              <Heart size={18} className="info-card-icon" />
              <div>
                <span className="info-card-label">PASSION</span>
                <span className="info-card-value">{profile?.aboutPassion || 'Problem Solving'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
