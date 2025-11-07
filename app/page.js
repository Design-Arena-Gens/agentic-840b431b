'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  const sections = {
    about: {
      title: 'About Me',
      icon: '👤',
      content: (
        <>
          <h2>Professional Profile</h2>
          <p className={styles.highlight}>
            Results-driven professional with expertise in creating innovative solutions
            and delivering exceptional outcomes. Passionate about technology, design,
            and continuous learning.
          </p>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>5+</div>
              <div className={styles.statLabel}>Years Experience</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Projects Completed</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>15+</div>
              <div className={styles.statLabel}>Technologies</div>
            </div>
          </div>
        </>
      )
    },
    experience: {
      title: 'Experience',
      icon: '💼',
      content: (
        <>
          <h2>Professional Experience</h2>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Senior Developer</h3>
                <p className={styles.company}>Tech Innovations Inc.</p>
                <p className={styles.period}>2021 - Present</p>
                <ul>
                  <li>Led development of scalable web applications</li>
                  <li>Mentored junior developers and conducted code reviews</li>
                  <li>Implemented CI/CD pipelines improving deployment efficiency by 60%</li>
                </ul>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Full Stack Developer</h3>
                <p className={styles.company}>Digital Solutions Ltd.</p>
                <p className={styles.period}>2019 - 2021</p>
                <ul>
                  <li>Developed responsive web applications using React and Node.js</li>
                  <li>Optimized database queries reducing load times by 40%</li>
                  <li>Collaborated with design team to implement pixel-perfect UIs</li>
                </ul>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3>Junior Developer</h3>
                <p className={styles.company}>StartUp Ventures</p>
                <p className={styles.period}>2018 - 2019</p>
                <ul>
                  <li>Built RESTful APIs and integrated third-party services</li>
                  <li>Participated in agile development processes</li>
                  <li>Contributed to open-source projects</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )
    },
    skills: {
      title: 'Skills',
      icon: '⚡',
      content: (
        <>
          <h2>Technical Skills</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skillCategory}>
              <h3>Frontend</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>React</span>
                <span className={styles.skillTag}>Next.js</span>
                <span className={styles.skillTag}>Vue.js</span>
                <span className={styles.skillTag}>TypeScript</span>
                <span className={styles.skillTag}>CSS/SASS</span>
                <span className={styles.skillTag}>Tailwind</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Backend</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>Node.js</span>
                <span className={styles.skillTag}>Python</span>
                <span className={styles.skillTag}>PostgreSQL</span>
                <span className={styles.skillTag}>MongoDB</span>
                <span className={styles.skillTag}>REST APIs</span>
                <span className={styles.skillTag}>GraphQL</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Tools & DevOps</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>Git</span>
                <span className={styles.skillTag}>Docker</span>
                <span className={styles.skillTag}>AWS</span>
                <span className={styles.skillTag}>CI/CD</span>
                <span className={styles.skillTag}>Vercel</span>
                <span className={styles.skillTag}>Linux</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Soft Skills</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>Leadership</span>
                <span className={styles.skillTag}>Communication</span>
                <span className={styles.skillTag}>Problem Solving</span>
                <span className={styles.skillTag}>Agile/Scrum</span>
              </div>
            </div>
          </div>
        </>
      )
    },
    education: {
      title: 'Education',
      icon: '🎓',
      content: (
        <>
          <h2>Education & Certifications</h2>
          <div className={styles.educationGrid}>
            <div className={styles.educationCard}>
              <div className={styles.educationIcon}>🎓</div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p className={styles.institution}>University of Technology</p>
              <p className={styles.period}>2014 - 2018</p>
              <p>Focus on Software Engineering and Web Development</p>
            </div>
            <div className={styles.educationCard}>
              <div className={styles.educationIcon}>📜</div>
              <h3>AWS Certified Solutions Architect</h3>
              <p className={styles.institution}>Amazon Web Services</p>
              <p className={styles.period}>2022</p>
            </div>
            <div className={styles.educationCard}>
              <div className={styles.educationIcon}>📜</div>
              <h3>Professional Scrum Master I</h3>
              <p className={styles.institution}>Scrum.org</p>
              <p className={styles.period}>2021</p>
            </div>
          </div>
        </>
      )
    },
    contact: {
      title: 'Contact',
      icon: '📧',
      content: (
        <>
          <h2>Get In Touch</h2>
          <div className={styles.contactGrid}>
            <a href="mailto:contact@example.com" className={styles.contactCard}>
              <div className={styles.contactIcon}>📧</div>
              <h3>Email</h3>
              <p>contact@example.com</p>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.contactCard}>
              <div className={styles.contactIcon}>💼</div>
              <h3>LinkedIn</h3>
              <p>linkedin.com/in/yourprofile</p>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.contactCard}>
              <div className={styles.contactIcon}>💻</div>
              <h3>GitHub</h3>
              <p>github.com/yourprofile</p>
            </a>
            <a href="tel:+1234567890" className={styles.contactCard}>
              <div className={styles.contactIcon}>📱</div>
              <h3>Phone</h3>
              <p>+1 (234) 567-890</p>
            </a>
          </div>
          <div className={styles.downloadSection}>
            <button className={styles.downloadBtn}>
              📥 Download PDF Resume
            </button>
          </div>
        </>
      )
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.avatar}>
              <div className={styles.avatarCircle}>JD</div>
            </div>
            <div className={styles.headerText}>
              <h1 className={styles.name}>John Doe</h1>
              <p className={styles.title}>Full Stack Developer & Creative Problem Solver</p>
            </div>
          </div>
          <div className={styles.headerBg}></div>
        </header>

        <div className={styles.content}>
          <nav className={styles.sidebar}>
            {Object.entries(sections).map(([key, section]) => (
              <button
                key={key}
                className={`${styles.navItem} ${activeSection === key ? styles.active : ''}`}
                onClick={() => setActiveSection(key)}
              >
                <span className={styles.navIcon}>{section.icon}</span>
                <span className={styles.navText}>{section.title}</span>
              </button>
            ))}
          </nav>

          <section className={styles.mainContent}>
            <div className={styles.contentWrapper}>
              {sections[activeSection].content}
            </div>
          </section>
        </div>
      </div>

      <div className={styles.backgroundPattern}></div>
    </main>
  )
}
