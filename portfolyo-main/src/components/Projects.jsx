import React, { useRef, useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const targetRef = useRef(null);
  const gridRef = useRef(null);
  const [projectsData, setProjectsData] = useState([]);

  useGSAP(() => {
    gsap.from('.projects-header-wrapper', {
      scrollTrigger: {
        trigger: targetRef.current,
        start: 'top 85%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: "power2.out"
    });

    gsap.to(gridRef.current, {
      xPercent: -60,
      ease: "none",
      scrollTrigger: {
        trigger: targetRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1
      }
    });
  }, { scope: targetRef });

  useEffect(() => {
    // Replaced failing backend fetch with hardcoded local projects
    const fallbackProjects = [
      {
        title: "Food Ordering Web App",
        category: "WEB APP",
        description: "This is a web application that allows users to browse food items, place orders, and get them delivered easily. It provides a simple and user-friendly interface for selecting restaurants, ordering food, and managing orders online.",
        tech: ["HTML", "CSS", "JS"],
        githubLink: "https://github.com/charankumarmuppala/food-ordering-website.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "buyX-Mobile-E-Commerce-Platform",
        category: "WEBSITE",
        description: "buyX is a mobile-based e-commerce platform that allows users to easily browse, search, and purchase products online. It provides a user-friendly interface where customers can view product details, add items to their cart, and make secure payments. The platform also offers features like order tracking, user accounts, and personalized recommendations to enhance the shopping experience. Overall, buyX makes online shopping fast, convenient, and accessible from any mobile device.",
        tech: ["Django", "Python", "HTML", "CSS", "JS"],
        githubLink: "https://github.com/charankumarmuppala/buyX-Mobile-E-Commerce-Platform.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "rainfall-in-india",
        category: "MACHINE LEARNING",
        description: "In this project, I worked on rainfall data of India using data preprocessing and exploratory data analysis (EDA). First, I cleaned the data by removing errors and handling missing values. Then, I analyzed the data to understand rainfall patterns across different states and years. I used simple graphs to identify trends, seasonal changes, and regions with high and low rainfall. This helped in understanding how rainfall varies in India.",
        tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        githubLink: "https://github.com/charankumarmuppala/rainfall-in-india.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "AI Image Generator",
        category: "MACHINE LEARNING",
        description: "A web application that generates unique images from text descriptions using advanced diffusion models.",
        tech: ["Python", "Flask", "React", "PyTorch"],
        githubLink: "",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "IPL Analysis",
        category: "EXCEL DASHBOARD",
        description: "In this project, I created an IPL analysis dashboard using MS Excel. I cleaned and organized the dataset, and used charts and pivot tables to analyze team performance, player statistics, and match results. The dashboard provides clear insights through simple visuals, making it easy to understand IPL trends and data.",
        tech: ["MS EXCEL"],
        githubLink: "https://github.com/charankumarmuppala/IPL-Analysis.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Electric Vehicle (EV) Sales Dashboard – India",
        category: "POWER BI DASHBOARD",
        description: "This project presents a Power BI dashboard analyzing Electric Vehicle (EV) sales in India across states, manufacturers, and time periods. It provides insights into EV growth, market trends, and top-performing regions and companies through interactive visuals.",
        tech: ["POWER BI"],
        githubLink: "https://github.com/charankumarmuppala/electric-vehicles-analysis-using-power-bi.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Wedding Event Management",
        category: "WEBSITE",
        description: "This is a frontend web project designed to help users explore and plan wedding events through a simple and user-friendly interface. It showcases wedding services, event planning features, and responsive design using HTML, CSS, and JavaScript.",
        tech: ["HTML", "CSS", "JS"],
        githubLink: "https://github.com/charankumarmuppala/wedding-event-management-website-.git",
        liveLink: "",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop"
      }
    ];
    setProjectsData(fallbackProjects);
  }, []);


  return (
    <section id="projects" ref={targetRef} className="projects-scroll-section">
      <div className="projects-sticky-container">

        <div className="projects-header-wrapper">
          <div className="section-header" style={{ marginBottom: "0", zIndex: 1 }}>
            <span className="mono-text">WORK</span>
            <h2 className="section-title">PROJECTS</h2>
          </div>
        </div>

        <div className="projects-carousel-wrapper" style={{ marginTop: "3rem" }}>
          <div ref={gridRef} className="projects-grid">
            {projectsData.map((project, index) => (
              <Tilt
                key={index}
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                scale={1.02}
                transitionSpeed={2500}
                className="project-card-wrapper"
              >
                <div className="project-card">
                  <div
                    className="project-bg"
                    style={{ backgroundImage: `url(${project.image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop'})` }}
                  ></div>
                  <div className="project-overlay"></div>

                  <div className="project-content">
                    <div className="project-top">
                      <div className="project-id">{index < 9 ? `0${index + 1}` : index + 1}</div>
                    </div>

                    <div className="project-bottom">
                      <p className="project-category mono-text">{project.category || 'PROJECT'}</p>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-description text-dim">{project.description}</p>

                      <div className="project-tags">
                        {project.tech && project.tech.map((tag, i) => (
                          <span key={i} className="tag">{tag}</span>
                        ))}
                      </div>

                      <div className="project-links">
                        {project.githubLink && (
                          <a href={project.githubLink} className="project-link" target="_blank" rel="noreferrer">
                            SOURCE <ExternalLink size={14} />
                          </a>
                        )}
                        {project.liveLink && (
                          <a href={project.liveLink} className="project-link primary" target="_blank" rel="noreferrer">
                            LIVE DEMO <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
