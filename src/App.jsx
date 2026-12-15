import { useEffect, useState } from 'react'
import './App.css'

const data = {
  name: 'Robert NTIVUGURUZWA',
  role: 'Information Systems Student & Web Developer',
  intro:
    'Final-year Information Systems Management student at UNILAK. I build practical web applications with React, PHP and MySQL, and I am looking for an opportunity to grow as a developer.',
  photo: '/profile.jpeg',
  about: [
    'I am a final-year student at the University of Lay Adventists of Kigali (UNILAK), studying Information Systems Management.',
    'My coursework covers data structures, C++, PHP/MySQL web development and information systems management. I enjoy turning real-world processes into simple, reliable web systems.',
  ],
  stats: [
    { value: '2026', label: 'Graduating' },
    { value: '2+', label: 'Projects built' },
    { value: '6', label: 'Technologies' },
  ],
  education: {
    school: 'University of Lay Adventists of Kigali (UNILAK)',
    degree: 'Bachelor of Information Systems Management',
    period: '2023 – 2026',
  },
  skills: [
    { name: 'React', level: 75 },
    { name: 'JavaScript', level: 75 },
    { name: 'HTML / CSS', level: 85 },
    { name: 'PHP', level: 80 },
    { name: 'MySQL', level: 80 },
    { name: 'C++', level: 70 },
  ],
  languages: ['English', 'Kinyarwanda', 'Russian (A1)'],
  projects: [
    {
      title: 'Girinka Cattle Tracking System',
      type: 'Capstone Project · 2026',
      desc: 'A web application that tracks the distribution of cattle under Rwanda’s Girinka program, with records management and reporting.',
      tags: ['React', 'PHP', 'MySQL'],
      link: '#',
      code: '#',
    },
    {
      title: 'Personal Portfolio',
      type: 'Side Project · 2026',
      desc: 'A responsive portfolio website built with React and Vite, with all content managed from a single data object.',
      tags: ['React', 'Vite', 'CSS'],
      link: '#',
      code: '#',
    },
  ],
  contact: {
    phone: '+250 787 522 963',
    email: 'bestrbrt7@gmail.com',
    github: 'https://github.com/paxmr27',
    linkedin: 'https://linkedin.com/in/Robert Ntivuguruzwa',
    location: 'Kicukiro, Kigali, Rwanda',
  },
}

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

export default function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && e.target.classList.add('show')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))

    const spy = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    document.querySelectorAll('section[id]').forEach((s) => spy.observe(s))

    return () => {
      reveal.disconnect()
      spy.disconnect()
    }
  }, [])

  const c = data.contact

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        
<a href="/" className="logo">
  <img src="/nr-logo.png" alt="NR - Ntivuguruzwa Robert" />
</a>

        <ul className={menu ? 'open' : ''}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="burger"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? '✕' : '☰'}
        </button>
      </nav>

      {/* ---------- HERO ---------- */}
      <header id="home" className="hero">
        <div className="container hero-grid">
          <div className="hero-text reveal">
            <p className="hello">Hello, I’m</p>
            <h1>{data.name}</h1>
            <h2>{data.role}</h2>
            <p className="intro">{data.intro}</p>
            <div className="actions">
              <a href="#projects" className="btn primary">
                View my work
              </a>
              <a href="#contact" className="btn ghost">
                Contact me
              </a>
            </div>
            <div className="socials">
              <a href={c.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${c.email}`}>Email</a>
            </div>
          </div>

          <div className="hero-photo reveal">
            <div className="frame">
              <img
                src={data.photo}
                alt={data.name}
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
            <div className="chip chip-1">React Developer</div>
            <div className="chip chip-2">UNILAK · 2026</div>
          </div>
        </div>
        <a href="#about" className="scroll-down" aria-label="Scroll down">
          ↓
        </a>
      </header>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="section">
        <div className="container">
          <div className="heading reveal">
            <span>01</span>
            <h3>About Me</h3>
          </div>

          <div className="about-grid">
            <div className="reveal">
              {data.about.map((p) => (
                <p key={p} className="lead">
                  {p}
                </p>
              ))}
              <div className="stats">
                {data.stats.map((s) => (
                  <div key={s.label} className="stat">
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="edu reveal">
              <p className="edu-label">Education</p>
              <h4>{data.education.degree}</h4>
              <p>{data.education.school}</p>
              <p className="muted">{data.education.period}</p>

              <p className="edu-label" style={{ marginTop: 24 }}>
                Languages
              </p>
              <div className="tags">
                {data.languages.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className="section alt">
        <div className="container">
          <div className="heading reveal">
            <span>02</span>
            <h3>Skills</h3>
          </div>

          <div className="skills-grid">
            {data.skills.map((s) => (
              <div key={s.name} className="skill reveal">
                <div className="skill-top">
                  <span>{s.name}</span>
                  <span>{s.level}%</span>
                </div>
                <div className="bar">
                  <div className="fill" style={{ '--w': `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section">
        <div className="container">
          <div className="heading reveal">
            <span>03</span>
            <h3>Projects</h3>
          </div>

          <div className="projects">
            {data.projects.map((p) => (
              <article key={p.title} className="card reveal">
                <p className="card-type">{p.type}</p>
                <h4>{p.title}</h4>
                <p className="card-desc">{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="card-links">
                  <a href={p.link} target="_blank" rel="noreferrer">
                    Live demo →
                  </a>
                  <a href={p.code} target="_blank" rel="noreferrer">
                    Source code →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="section alt">
        <div className="container">
          <div className="heading reveal">
            <span>04</span>
            <h3>Get In Touch</h3>
          </div>

          <p className="lead center reveal">
            I’m open to internships, junior developer roles and freelance
            projects. Send me a message and I’ll reply as soon as I can.
          </p>

          <div className="contact-grid">
            <a href={`mailto:${c.email}`} className="contact-card reveal">
              <span>Email</span>
              <strong>{c.email}</strong>
            </a>
            <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="contact-card reveal">
              <span>Phone</span>
              <strong>{c.phone}</strong>
            </a>
            <div className="contact-card reveal">
              <span>Location</span>
              <strong>{c.location}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container footer-row">
          <p>© 2026 {data.name}. All rights reserved.</p>
          <div>
            <a href={c.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${c.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </>
  )
}