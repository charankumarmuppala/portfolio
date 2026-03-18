import React, { useState, useRef } from 'react';
import { ExternalLink, Mail, Linkedin, Github, Code, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from('.section-header', {
      scrollTrigger: {
        trigger: '.section-header',
        start: 'top 85%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: "power2.out"
    });

    gsap.from('.contact-info-left', {
      scrollTrigger: {
        trigger: '.contact-hero',
        start: 'top 85%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      x: -50,
      duration: 0.8,
      ease: "power2.out"
    });

    gsap.from('.contact-form-card', {
      scrollTrigger: {
        trigger: '.contact-hero',
        start: 'top 85%',
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      x: 50,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out"
    });
  }, { scope: containerRef });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('Please fill in all fields.');
      return;
    }
    setFormStatus('Sending...');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "fd39da44-4bbf-4653-a38c-4dc838ef613a", // Important: You must replace this string with your real access key
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus('Message sent successfully! ✓');
        setFormData({ name: '', email: '', message: '' });

        // Clear success message after 5 seconds
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus(`API Error: ${result.message}`);
        console.error("Web3Forms API Error:", result);
      }
    } catch (error) {
      setFormStatus(`Network Error: ${error.message}`);
      console.error("Web3Forms Network Error:", error);
    }
  };

  return (
    <footer id="contact" className="contact-section section-container" ref={containerRef}>
      <div className="section-header" style={{ marginBottom: '3rem' }}>
        <span className="mono-text">CONTACT</span>
        <h2 className="section-title"><Mail className="inline-icon" /> GET IN TOUCH</h2>
      </div>
      {/* Hero Row: Title + Form */}
      <div className="contact-hero">
        {/* Left Side: Title and Info Grid */}
        <div className="contact-info-left">
          <div className="contact-header">
            <h2 className="contact-title">
              Let's Build<br />
              <span className="text-dim">Something Cool</span><br />
              Together.
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-column">
              <h4 className="column-title mono-text">CONNECT</h4>
              <div className="contact-links">
                <a href="mailto:charankumarmuppala@gmail.com" className="contact-item">
                  <Mail size={16} /> charankumarmuppala@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/muppalacharankumar/" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <Linkedin size={16} /> LinkedIn <ExternalLink size={12} />
                </a>
                <a href="https://github.com/charankumarmuppala" target="_blank" rel="noopener noreferrer" className="contact-item">
                  <Github size={16} /> GitHub <ExternalLink size={12} />
                </a>

              </div>
            </div>

            <div className="contact-column">
              <h4 className="column-title mono-text">MORE</h4>
              <div className="contact-info">
                <p><strong>Mobile:</strong><br />+91-7981041037</p>
              </div>
            </div>

            <div className="contact-column">
              <h4 className="column-title mono-text">LOCATION</h4>
              <div className="contact-info">
                <p>India</p>
                <p className="remote-status">
                  <span className="status-dot"></span> Remote Available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="contact-form-card">
          <h3 className="form-card-heading">Send a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="How can I help you?"
                rows="4"
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="send-message-btn">
              <Send size={16} /> Send Message
            </button>
            {formStatus && <p className="form-status-msg">{formStatus}</p>}
          </form>
        </div>
      </div>

      <div className="contact-footer">
        <p className="copyright mono-text">© {new Date().getFullYear()} Muppala Charan Kumar.</p>
        <button className="back-to-top mono-text" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          BACK TO START ↑
        </button>
      </div>
    </footer>
  );
};

export default Contact;
