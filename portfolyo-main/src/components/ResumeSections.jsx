import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

// Helper to convert Google Drive share links into direct image links
const getImageUrl = (url) => {
  if (!url) return null;
  const driveRegex = /drive\.google\.com\/file\/d\/([^\/]+)/;
  const match = url.match(driveRegex);
  if (match && match[1]) {
    return `https://drive.google.com/uc?id=${match[1]}`;
  }
  return url;
};
import { Award, BookOpen, FileBadge, Code, Linkedin } from 'lucide-react';
import './ResumeSections.css';
import Achievements from './Achievements';

const educationsData = [
  {
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    date: "AUG '23 — PRESENT",
    location: '📍 Phagwara, Punjab',
    score: 'CGPA: 6.8',
    badgeClass: 'silver'
  },
  {
    institution: 'Sri Chaitanya Jr College',
    degree: 'Intermediate (12th Grade)',
    date: "JUN '21 — MAR '23",
    location: '📍 Tirupati, Andhra Pradesh',
    score: '83%',
    badgeClass: 'silver'
  },
  {
    institution: 'Bhashyam E.M School',
    degree: 'Matriculation (10th Grade)',
    date: "JUN '20 — APR '21",
    location: '📍 Madanapalle, Andhra Pradesh',
    score: 'CGPA: 9.8',
    badgeClass: 'gold'
  }
];

const ResumeSections = () => {
  const [experiences, setExperiences] = useState([
    {
      _id: 'exp_ml_intern',
      title: 'ML ENGINEER INTERN',
      company: 'Infosys Springboard',
      description: 'This project analyzes a dataset using Python and EDA techniques to understand content patterns and distribution. It uses visualizations to compare original and licensed content and identify key trends in the data.',
      date: "FEB '26 — PRESENT",
      createdAt: new Date().toISOString()
    }
  ]);
  const [trainings, setTrainings] = useState([
    {
      _id: 'train_data_analytics',
      title: 'Data Analytics Essentials: SQL, Python, Power BI, Tableau and Excel',
      organization: 'Lovely Professional University (Centre for Professional Enhancement)',
      description: 'Completed a skill development course covering key data analytics tools and technologies including SQL, Python, Power BI, Tableau, and Excel. Gained knowledge in data analysis, visualization, and handling real-world datasets.',
      date: "JUN '25 — AUG '25",
      createdAt: new Date(Date.now() - 10000).toISOString()
    }
  ]);
  const [certifications, setCertifications] = useState([
    {
      _id: 'cert_9',
      title: 'Data Structures and Algorithm',
      issuer: 'Lovely Professional University (iamneo / neo colab)',
      date: "Dec'24",
      url: 'https://drive.google.com/file/d/14vImfJRPd0ec2pMwrm3YnohmuVkqPHMT/view?usp=sharing',
      image: '/Data Strutures and Alogrithms.png'
    },
    {
      _id: 'cert_8',
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte (Forage)',
      date: "Aug'25",
      url: 'https://drive.google.com/file/d/1VkcGccW1jkNfJLlu9r7lRFQkohfaS5DI/view?usp=sharing',
      image: '/deloitte.png'
    },
    {
      _id: 'cert_7',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Forage (TATA Group)',
      date: "Aug'25",
      url: 'https://drive.google.com/file/d/1ubziQ3G28qQBbJpWqjnRcqQXypWjJUyZ/view?usp=sharing',
      image: '/tata.png'
    },
    {
      _id: 'cert_6',
      title: 'Data Analytics Essentials: SQL, Python, Power BI, Tableau and Excel',
      issuer: 'Lovely Professional University (Centre for Professional Enhancement)',
      date: "Aug'25",
      url: 'https://drive.google.com/file/d/1GUh8sQlYeJMGKecGKzocL1xcBg-STjV4/view?usp=drive_link',
      image: '/summer training .jpg'
    },
    {
      _id: 'cert_5',
      title: 'Introduction to Internet of Things',
      issuer: 'NPTEL (Indian Institute of Technology Kharagpur)',
      date: "Oct'25",
      url: 'https://drive.google.com/file/d/1wCFTYcOAmFH13fQT0uo5I3UJROxIj8Al/view?usp=sharing',
      image: '/nptel.png'
    }
  ]);
  const [socialPosts, setSocialPosts] = useState([
    {
      _id: 'social_1',
      authorName: 'Charan Kumar',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      content: 'Just launched my new portfolio website! Super excited to share my recent projects and experiences. Built with React.js, Framer Motion, and lots of caffeine. ☕🚀 #WebDevelopment #ReactJS #Portfolio #Frontend',
      likes: 24,
      comments: [
        { _id: 'c1', text: 'Looks amazing, great job!', createdAt: new Date(Date.now() - 3600000).toISOString() }
      ]
    },
    {
      _id: 'social_2',
      authorName: 'Charan Kumar',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      content: 'Finished building a Machine Learning model for analyzing rainfall patterns in India using Python, Pandas, and Matplotlib. The insights were fascinating! 🌧️📈 Check out the project section for more details.',
      likes: 15,
      comments: []
    }
  ]);
  const [commentInputs, setCommentInputs] = useState({});
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All'); // 'All', 'Experience', 'Training'
  const certScrollRef = useRef(null);
  const certGridRef = useRef(null);
  const socialScrollRef = useRef(null);

  useGSAP(() => {
    // Edu/Exp Timeline fade-ins
    gsap.utils.toArray('.edu-timeline-item').forEach((item, index) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        x: index % 2 === 0 ? -30 : 30,
        duration: 0.5,
        ease: "power2.out"
      });
    });

    // Certifications Section
    const certHeader = certScrollRef.current?.querySelector('.projects-header-wrapper');
    if (certHeader) {
      gsap.from(certHeader, {
        scrollTrigger: { trigger: certScrollRef.current, start: 'top 85%', toggleActions: "play none none reverse" },
        opacity: 0, y: 30, duration: 0.6, ease: "power2.out"
      });
    }

    gsap.from('.cert-card', {
      scrollTrigger: { trigger: certScrollRef.current, start: 'top 75%', toggleActions: "play none none reverse" },
      opacity: 0, scale: 0.95, duration: 0.4, stagger: 0.1
    });

    if (certGridRef.current) {
      gsap.to(certGridRef.current, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: certScrollRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1
        }
      });
    }
  });

  const scroll = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trainRes, expRes, certRes, socialRes] = await Promise.all([
          fetch('http://localhost:5000/api/public/trainings'),
          fetch('http://localhost:5000/api/public/experiences'),
          fetch('http://localhost:5000/api/public/certifications'),
          fetch('http://localhost:5000/api/public/socialposts')
        ]);

        if (trainRes.ok) {
          const fetchedTrains = await trainRes.json();
          setTrainings(prev => [...prev, ...fetchedTrains]);
        }
        if (expRes.ok) {
          const fetchedExps = await expRes.json();
          setExperiences(prev => [...prev, ...fetchedExps]);
        }
        if (certRes.ok) setCertifications(await certRes.json());
        if (socialRes.ok) {
          const fetchedSocials = await socialRes.json();
          setSocialPosts(prev => [...prev, ...fetchedSocials]);
        }
      } catch (err) {
        console.error('Failed to fetch resume data', err);
      }
    };
    fetchData();
  }, []);

  const handleLike = async (postId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/public/socialposts/${postId}/like`, {
        method: 'POST'
      });
      if (res.ok) {
        const data = await res.json();
        setSocialPosts(posts => posts.map(p => p._id === postId ? { ...p, likes: data.likes } : p));
        if (selectedPost && selectedPost._id === postId) {
          setSelectedPost(prev => ({ ...prev, likes: data.likes }));
        }
      }
    } catch (err) {
      console.error('Failed to like post', err);
    }
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/public/socialposts/${postId}/comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        const updatedComments = await res.json();
        setSocialPosts(posts => posts.map(p => p._id === postId ? { ...p, comments: updatedComments } : p));
        if (selectedPost && selectedPost._id === postId) {
          setSelectedPost(prev => ({ ...prev, comments: updatedComments }));
        }
        setCommentInputs(prev => ({ ...prev, [postId]: '' })); // clear input
      }
    } catch (err) {
      console.error('Failed to post comment', err);
    }
  };

  // Combine and sort trainings and experiences
  const combinedTimeline = [
    ...trainings.map(t => ({ ...t, type: 'Training' })),
    ...experiences.map(e => ({ ...e, type: 'Experience' }))
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Sort newest first

  const filteredTimeline = combinedTimeline.filter(item =>
    activeFilter === 'All' ? true : item.type === activeFilter
  );

  return (
    <>
      {/* Training & Experience Section */}
      <section id="training" className="training-section section-container">
        <div className="section-header" style={{ alignItems: 'center', textAlign: 'center' }}>
          <span className="mono-text">MY JOURNEY</span>
          <h2 className="section-title timeline-section-title">Training <span className="title-ampersand">&</span> <span className="title-outline">Experience</span></h2>
        </div>

        <div className="timeline-filters">
          <button
            className={`filter-pill ${activeFilter === 'All' ? 'active' : ''}`}
            onClick={() => setActiveFilter('All')}
          >
            All
          </button>
          <button
            className={`filter-pill ${activeFilter === 'Experience' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Experience')}
          >
            Experience
          </button>
          <button
            className={`filter-pill ${activeFilter === 'Training' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Training')}
          >
            Training
          </button>
        </div>

        <div className="edu-timeline">
          <div className="edu-timeline-line"></div>
          {filteredTimeline.length > 0 ? filteredTimeline.map((item, index) => (
            <div
              key={item._id}
              className="edu-timeline-item"
            >
              <div className="edu-dot-wrapper">
                <div className={`edu-dot ${index === 0 ? 'active' : ''}`} />
                {index === 0 && <div className="edu-dot-ring" />}
              </div>
              <div className={`edu-card ${index === 0 ? 'edu-card-active' : ''}`}>
                <div className="edu-card-header">
                  <div>
                    <h4 className="edu-institution">{item.type === 'Training' ? item.organization : item.company}</h4>
                    <p className="edu-degree">{item.title}</p>
                  </div>
                  <span className={`edu-badge ${item.type === 'Training' ? 'gold' : 'silver'}`}>
                    {item.type}
                  </span>
                </div>
                {item.description && (
                  <div style={{ padding: '0 1.5rem', marginBottom: '1rem', color: '#8892b0', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    {item.description}
                  </div>
                )}
                <div className="edu-card-footer">
                  <span className="edu-date mono-text">{item.date || '—'}</span>
                  <span className="edu-location"></span>
                </div>
              </div>
            </div>
          )) : (
            <p className="text-dim text-center" style={{ width: '100%', padding: '2rem 0' }}>No items found for {activeFilter.toLowerCase()}.</p>
          )}
        </div>
      </section>


      {/* Certificates Section */}
      <section id="certificates" ref={certScrollRef} className="projects-scroll-section resume-section">
        <div className="projects-sticky-container">
          <div className="projects-header-wrapper">
            <div className="section-header" style={{ marginBottom: "0", zIndex: 1, paddingLeft: "4%" }}>
              <span className="mono-text">QUALIFICATIONS</span>
              <h2 className="section-title"><FileBadge className="inline-icon" /> CERTIFICATIONS</h2>
            </div>
          </div>

          <div className="projects-carousel-wrapper" style={{ marginTop: "3rem" }}>
            <div ref={certGridRef} className="projects-grid">
              {certifications.length > 0 ? certifications.map((cert) => (
                <div key={cert._id} className="project-card-wrapper" style={{ width: "340px", minWidth: "340px" }}>
                  <div
                    className="cert-card"
                    style={{
                      backgroundColor: "#0d0d12",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      borderRadius: "16px",
                      padding: "1.2rem",
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)",
                      height: "100%"
                    }}
                  >
                    <div className="cert-image-container" style={{ width: "100%", height: "200px", backgroundColor: "#fff", borderRadius: "8px", marginBottom: "1.5rem", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                      {cert.image && <img src={cert.image} alt={cert.title} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "0.5rem" }} />}
                    </div>
                    
                    <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#f1f5f9", marginBottom: "0.8rem", lineHeight: "1.4", flexGrow: 1 }}>{cert.title}</h3>
                    
                    <div style={{ color: "#94a3b8", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                      {cert.issuer} | {cert.date}
                    </div>
                    
                    <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" style={{ color: "#00e5ff", fontWeight: "700", fontSize: "0.8rem", letterSpacing: "0.05em", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem", transition: "all 0.3s" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> VIEW CREDENTIAL
                      </a>
                    </div>
                  </div>
                </div>
              )) : (
                <p className="text-dim text-center">No certifications available.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Achievements />

      {/* Education Section */}
      <section id="education" className="resume-section section-container">
        <div className="section-header">
          <span className="mono-text">BACKGROUND</span>
          <h2 className="section-title"><BookOpen className="inline-icon" /> EDUCATION</h2>
        </div>

        <div className="edu-timeline">
          <div className="edu-timeline-line"></div>
          {educationsData.map((item, index) => (
            <div
              key={index}
              className="edu-timeline-item"
            >
              <div className="edu-dot-wrapper">
                <div className={`edu-dot ${index === 0 ? 'active' : ''}`} />
                {index === 0 && <div className="edu-dot-ring" />}
              </div>
              <div className={`edu-card ${index === 0 ? 'edu-card-active' : ''}`}>
                <div className="edu-card-header">
                  <div>
                    <h4 className="edu-institution">{item.institution}</h4>
                    <p className="edu-degree">{item.degree}</p>
                  </div>
                  <span className={`edu-badge ${item.badgeClass}`}>
                    {item.score}
                  </span>
                </div>
                <div className="edu-card-footer">
                  <span className="edu-date mono-text">{item.date}</span>
                  <span className="edu-location">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Section */}
      <section id="social" className="resume-section section-container" style={{ paddingBottom: 0, borderBottom: 'none' }}>
        <div className="section-header" style={{ marginBottom: "2rem" }}>
          <span className="mono-text">NETWORKING</span>
          <h2 className="section-title"><Linkedin className="inline-icon" /> SOCIAL POSTS</h2>
        </div>

        <div style={{ width: '100%', margin: '0 auto' }}>
          <div className="elfsight-app-6fdb01e4-c474-4910-add6-d24bc9f01699" data-elfsight-app-lazy></div>
        </div>
      </section>
    </>
  );
};

export default ResumeSections;
