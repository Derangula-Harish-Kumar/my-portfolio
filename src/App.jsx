import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Code, Palette, Zap, Users, MessageCircle, Target, Sun, Moon } from 'lucide-react';

const Portfolio = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);

    // Simple animations without GSAP
    const animateElements = () => {
      const elements = document.querySelectorAll('.animate-on-load');
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0px)';
        }, index * 200);
      });
    };

    setTimeout(animateElements, 100);

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0px)';
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.6s ease-out';
      observer.observe(el);
    });
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const skills = [
    { name: 'React.js', level: 90, icon: <Code size={24} /> },
    { name: 'JavaScript (ES6+)', level: 85, icon: <Zap size={24} /> },
    { name: 'HTML5 & CSS3', level: 95, icon: <Palette size={24} /> },
    { name: 'Tailwind CSS', level: 88, icon: <Palette size={24} /> },
    { name: 'GSAP', level: 75, icon: <Zap size={24} /> },
    { name: 'Git & GitHub', level: 80, icon: <Github size={24} /> }
  ];

  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive personal portfolio showcasing projects and skills with smooth animations and modern design.',
      technologies: ['React.js', 'Tailwind CSS', 'GSAP'],
      features: ['Responsive Design', 'Smooth Animations', 'Interactive Navigation', 'Contact Form']
    },
    {
      title: 'Flower Decoration Business Website',
      description: 'An elegant, animated website for a flower decoration business with premium user experience.',
      technologies: ['HTML5', 'CSS3', 'Bootstrap 5', 'GSAP', 'Locomotive.js'],
      features: ['Smooth Scrolling', 'Interactive Animations', 'Responsive Layout', 'Business Showcase']
    },
    {
      title: 'SkillUp Learning Portal',
      description: 'A learning management system interface for online course management with modern UI.',
      technologies: ['React.js', 'Node.js', 'CSS3'],
      features: ['Course Management', 'User Dashboard', 'Responsive Design', 'Component Architecture']
    }
  ];

  const styles = {
    container: {
      backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
      color: isDarkMode ? 'white' : '#1e293b',
      minHeight: '100vh',
      fontFamily: "'Poppins', sans-serif",
      transition: 'all 0.3s ease'
    },
    navbar: {
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      zIndex: 50,
      padding: '1rem 1.5rem',
      borderBottom: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`,
      transition: 'all 0.3s ease'
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      cursor: 'pointer'
    },
    navMenu: {
      display: 'flex',
      gap: '2rem',
      listStyle: 'none',
      margin: 0,
      padding: 0,
      alignItems: 'center'
    },
    navLink: {
      color: isDarkMode ? 'white' : '#1e293b',
      textDecoration: 'none',
      transition: 'color 0.3s ease',
      cursor: 'pointer'
    },
    themeToggle: {
      backgroundColor: isDarkMode ? '#374151' : '#f3f4f6',
      border: 'none',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      color: isDarkMode ? '#fbbf24' : '#f59e0b'
    },
    hero: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #0f172a, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))'
        : 'linear-gradient(135deg, #ffffff, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
      padding: '2rem',
      transition: 'all 0.3s ease'
    },
    heroTitle: {
      fontSize: 'clamp(3rem, 8vw, 5rem)',
      fontWeight: 'bold',
      marginBottom: '1rem',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      opacity: 0,
      transform: 'translateY(50px)',
      transition: 'all 0.8s ease-out'
    },
    heroSubtitle: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      color: isDarkMode ? '#cbd5e1' : '#64748b',
      marginBottom: '2rem',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.8s ease-out'
    },
    heroDescription: {
      fontSize: '1.1rem',
      color: isDarkMode ? '#94a3b8' : '#64748b',
      maxWidth: '600px',
      margin: '0 auto 3rem',
      lineHeight: '1.6',
      opacity: 0,
      transform: 'translateY(30px)',
      transition: 'all 0.8s ease-out'
    },
    button: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '50px',
      border: 'none',
      fontSize: '1.1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      opacity: 0,
      transform: 'translateY(20px)'
    },
    section: {
      padding: '5rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    sectionAlt: {
      padding: '5rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.5)' : 'rgba(248, 250, 252, 0.5)',
      transition: 'all 0.3s ease'
    },
    sectionTitle: {
      fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '3rem',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    grid: {
      display: 'grid',
      gap: '2rem'
    },
    skillCard: {
      background: isDarkMode 
        ? 'linear-gradient(135deg, #1e293b, #334155)' 
        : 'linear-gradient(135deg, #ffffff, #f8fafc)',
      padding: '1.5rem',
      borderRadius: '1rem',
      border: `1px solid ${isDarkMode ? '#475569' : '#e2e8f0'}`,
      transition: 'all 0.3s ease',
      boxShadow: isDarkMode 
        ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
        : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    skillHeader: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '1rem',
      gap: '0.75rem'
    },
    skillName: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: isDarkMode ? 'white' : '#1e293b'
    },
    skillBar: {
      width: '100%',
      height: '8px',
      backgroundColor: isDarkMode ? '#475569' : '#e2e8f0',
      borderRadius: '4px',
      marginBottom: '0.5rem',
      overflow: 'hidden'
    },
    skillProgress: {
      height: '100%',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      borderRadius: '4px',
      transition: 'width 1.5s ease-out'
    },
    projectCard: {
      background: isDarkMode 
        ? 'linear-gradient(135deg, #1e293b, #334155)' 
        : 'linear-gradient(135deg, #ffffff, #f8fafc)',
      borderRadius: '1rem',
      overflow: 'hidden',
      border: `1px solid ${isDarkMode ? '#475569' : '#e2e8f0'}`,
      transition: 'all 0.3s ease',
      boxShadow: isDarkMode 
        ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
        : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    projectImage: {
      height: '200px',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #1e293b, #334155)' 
        : 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#3b82f6'
    },
    projectContent: {
      padding: '1.5rem'
    },
    projectTitle: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '0.75rem',
      color: isDarkMode ? 'white' : '#1e293b'
    },
    projectDescription: {
      color: isDarkMode ? '#94a3b8' : '#64748b',
      marginBottom: '1rem',
      lineHeight: '1.5'
    },
    techTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    techTag: {
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      color: '#3b82f6',
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      fontSize: '0.8rem'
    },
    featureList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    featureItem: {
      color: isDarkMode ? '#94a3b8' : '#64748b',
      fontSize: '0.9rem',
      marginBottom: '0.25rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem'
    },
    contactCard: {
      background: isDarkMode 
        ? 'linear-gradient(135deg, #1e293b, #334155)' 
        : 'linear-gradient(135deg, #ffffff, #f8fafc)',
      padding: '1.5rem',
      borderRadius: '1rem',
      border: `1px solid ${isDarkMode ? '#475569' : '#e2e8f0'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      textDecoration: 'none',
      color: isDarkMode ? 'white' : '#1e293b',
      transition: 'all 0.3s ease'
    },
    footer: {
      backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9',
      textAlign: 'center',
      padding: '2rem',
      color: isDarkMode ? '#94a3b8' : '#64748b',
      transition: 'all 0.3s ease'
    }
  };

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <div style={styles.logo}>HK</div>
          <ul style={styles.navMenu}>
            <li><a style={styles.navLink} onClick={() => scrollToSection(heroRef)}>Home</a></li>
            <li><a style={styles.navLink} onClick={() => scrollToSection(aboutRef)}>About</a></li>
            <li><a style={styles.navLink} onClick={() => scrollToSection(skillsRef)}>Skills</a></li>
            <li><a style={styles.navLink} onClick={() => scrollToSection(projectsRef)}>Projects</a></li>
            <li><a style={styles.navLink} onClick={() => scrollToSection(contactRef)}>Contact</a></li>
            <li>
              <button 
                onClick={toggleDarkMode}
                style={styles.themeToggle}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} style={styles.hero}>
        <div>
          <h1 className="animate-on-load" style={styles.heroTitle}>
            Derangula Harish Kumar
          </h1>
          <h2 className="animate-on-load" style={styles.heroSubtitle}>
            Frontend Developer | React Developer | Web Developer
          </h2>
          <p className="animate-on-load" style={styles.heroDescription}>
            Passionate about creating beautiful, responsive web experiences with modern technologies. 
            Specialized in React.js, animations, and user-centric design.
          </p>
          <button 
            className="animate-on-load"
            style={styles.button}
            onClick={() => scrollToSection(projectsRef)}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0px)'}
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} style={styles.sectionAlt}>
        <h2 className="animate-on-scroll" style={styles.sectionTitle}>About Me</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center'}}>
          <div className="animate-on-scroll">
            <p style={{fontSize: '1.1rem', color: isDarkMode ? '#cbd5e1' : '#64748b', lineHeight: '1.6', marginBottom: '1.5rem'}}>
              I'm an enthusiastic Frontend Developer with a strong foundation in modern web technologies. 
              My journey from Zoology to Web Development has given me a unique perspective on problem-solving 
              and attention to detail.
            </p>
            <p style={{fontSize: '1.1rem', color: isDarkMode ? '#cbd5e1' : '#64748b', lineHeight: '1.6', marginBottom: '1.5rem'}}>
              I specialize in creating responsive, user-friendly websites with React.js and modern CSS frameworks. 
              I'm passionate about animations, smooth user experiences, and writing clean, maintainable code.
            </p>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <MapPin size={20} style={{color: '#3b82f6'}} />
              <span style={{color: isDarkMode ? '#cbd5e1' : '#64748b'}}>Masab Tank, Hyderabad</span>
            </div>
          </div>
          <div className="animate-on-scroll" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem'}}>
            <div style={styles.skillCard}>
              <Target size={32} style={{color: '#3b82f6', marginBottom: '1rem'}} />
              <h3 style={{fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem'}}>Problem Solver</h3>
              <p style={{color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem'}}>Analytical thinking and creative solutions</p>
            </div>
            <div style={styles.skillCard}>
              <Users size={32} style={{color: '#8b5cf6', marginBottom: '1rem'}} />
              <h3 style={{fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem'}}>Team Player</h3>
              <p style={{color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem'}}>Excellent communication and collaboration</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} style={styles.section}>
        <h2 className="animate-on-scroll" style={styles.sectionTitle}>Technical Skills</h2>
        <div style={{...styles.grid, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
          {skills.map((skill, index) => (
            <div key={skill.name} className="animate-on-scroll" style={styles.skillCard}>
              <div style={styles.skillHeader}>
                <div style={{color: '#3b82f6'}}>{skill.icon}</div>
                <h3 style={styles.skillName}>{skill.name}</h3>
              </div>
              <div style={styles.skillBar}>
                <div 
                  style={{...styles.skillProgress, width: `${skill.level}%`}}
                ></div>
              </div>
              <span style={{color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem'}}>{skill.level}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} style={styles.sectionAlt}>
        <h2 className="animate-on-scroll" style={styles.sectionTitle}>Featured Projects</h2>
        <div style={{...styles.grid, gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))'}}>
          {projects.map((project, index) => (
            <div key={project.title} className="animate-on-scroll" style={styles.projectCard}>
              <div style={styles.projectImage}>
                <Code size={64} />
              </div>
              <div style={styles.projectContent}>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <p style={styles.projectDescription}>{project.description}</p>
                <div style={styles.techTags}>
                  {project.technologies.map((tech) => (
                    <span key={tech} style={styles.techTag}>{tech}</span>
                  ))}
                </div>
                <ul style={styles.featureList}>
                  {project.features.map((feature) => (
                    <li key={feature} style={styles.featureItem}>
                      <div style={{width: '4px', height: '4px', backgroundColor: '#3b82f6', borderRadius: '50%'}}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} style={styles.section}>
        <h2 className="animate-on-scroll" style={styles.sectionTitle}>Let's Work Together</h2>
                  <p className="animate-on-scroll" style={{textAlign: 'center', fontSize: '1.1rem', color: isDarkMode ? '#94a3b8' : '#64748b', marginBottom: '3rem'}}>
          I'm always excited about new opportunities and interesting projects. 
          Let's connect and create something amazing together!
        </p>
        <div className="animate-on-scroll" style={styles.contactGrid}>
          <a href="mailto:dharishk8@gmail.com" style={styles.contactCard}>
            <Mail size={24} style={{color: '#3b82f6'}} />
            <span>dharishk8@gmail.com</span>
          </a>
          <a href="tel:+917569946069" style={styles.contactCard}>
            <Phone size={24} style={{color: '#8b5cf6'}} />
            <span>+91 7569946069</span>
          </a>
          <div style={styles.contactCard}>
            <MapPin size={24} style={{color: '#ec4899'}} />
            <span>Hyderabad, India</span>
          </div>
        </div>
        <div className="animate-on-scroll" style={{textAlign: 'center'}}>
          <a href="mailto:dharishk8@gmail.com" style={{...styles.button, textDecoration: 'none', display: 'inline-block'}}>
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 Derangula Harish Kumar. Built with React & ❤️</p>
      </footer>
    </div>
  );
};

export default Portfolio;