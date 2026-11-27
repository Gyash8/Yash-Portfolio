"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Code2, Github, Mail, Menu, X, MapPin, BriefcaseBusiness, GraduationCap, ExternalLink, Sparkles, FileDown, Linkedin } from "lucide-react";

const projects = [
  {
    number: "01", name: "ClientFlow", type: "PERSONAL PRODUCT · FULL STACK",
    description: "A lead management application designed to help teams organise prospects, track lead stages and manage follow-ups in one place.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Auth.js"],
    live: "https://clientflow-ochre-theta.vercel.app/", github: "https://github.com/Gyash8/clientflow", featured: true,
  },
  {
    number: "02", name: "LFPS Delhi", type: "CLIENT WEBSITE · PHP",
    description: "Designed and independently developed a website for an education organisation.",
    stack: ["PHP", "HTML", "CSS", "JavaScript"], live: "https://www.lfpsdelhi.com/",
  },
  {
    number: "03", name: "LFPS YV", type: "CLIENT WEBSITE · WORDPRESS",
    description: "Designed and independently developed a WordPress website, shaping the website experience and presentation.",
    stack: ["WordPress", "PHP", "HTML", "CSS"], live: "https://lfpsyv.in/",
  },
  {
    number: "04", name: "SR Capital", type: "CLIENT WEBSITE · WORDPRESS",
    description: "Designed and independently developed a WordPress website for a client business.",
    stack: ["WordPress", "PHP", "HTML", "CSS"], live: "https://srcapital.in/",
  },
  {
    number: "05", name: "Assignment", type: "COMPANY ASSIGNMENT · API INTEGRATION",
    description: "A React.js assignment that fetches user data from an external API and displays the returned information.",
    stack: ["React.js", "HTML", "CSS", "JavaScript", "REST API"], live: "https://assignment-swart-nu.vercel.app/",
  },
  {
    number: "06", name: "Crypto Market", type: "PERSONAL PROJECT · LIVE API",
    description: "A cryptocurrency market interface that fetches and displays live market data using the GeekCoin API.",
    stack: ["React.js", "HTML", "CSS", "JavaScript", "GeekCoin API"], live: "https://crypto-livid-three.vercel.app/",
  },
];

const skills = [
  { title: "FRONTEND", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "SASS"] },
  { title: "BACKEND & DATABASE", items: ["Node.js", "Express.js", "PHP", "MongoDB", "MySQL", "REST APIs"] },
  { title: "CMS & E-COMMERCE", items: ["WordPress", "Shopify"] },
  { title: "TOOLS & WORKFLOW", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

const experience = [
  { role: "Software Engineer", company: "Appinventiv", period: "Mar 2025 — Present", note: "Working on web development and CMS-based solutions." },
  { role: "Web Developer", company: "AVSP Infotech", period: "Jan 2024 — Mar 2025", note: "Contributed to website development and delivery." },
  { role: "Web Developer", company: "Amour Retail", period: "Jul 2023 — Dec 2023", note: "Worked on web experiences and website implementation." },
  { role: "Web Developer", company: "All India Marketing HR Solutions", period: "Apr 2022 — Jun 2023", note: "Started professional journey building and maintaining websites." },
];

const reveal = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <div className="noise" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>YS<span>.</span></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Work", "Skills", "Experience", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
            <a className="nav-cta" href="/Yash-Sharma-Resume.pdf" download>Download CV <FileDown size={15} /></a>
          </div>
        </nav>
      </header>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal} className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" /></motion.div>
          <motion.h1 initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{duration:.65, delay:.08}}}}>Building digital<br /><span className="muted-text">experiences</span><br />that work.</motion.h1>
          <motion.p className="hero-description" initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{duration:.55, delay:.18}}}}>I&apos;m Yash Sharma, a developer with 4+ years of experience turning ideas into clean, functional and user-focused web experiences.</motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{duration:.55, delay:.25}}}}>
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="/Yash-Sharma-Resume.pdf" download>Download resume <FileDown size={16} /></a>
          </motion.div>
        </div>
        <motion.div className="hero-aside" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:.8, delay:.25}}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-monogram">Y<span>.</span></div>
          <div className="hero-code"><Code2 size={15} /> <span>Ideas → Interface → Impact</span></div>
          <div className="floating-card"><Sparkles size={15} /><span>Curious by nature.<br /><b>Builder by choice.</b></span></div>
        </motion.div>
        <div className="hero-bottom"><span>BASED IN DELHI, INDIA</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span><span>01 / 05</span></div>
      </section>

      <section className="intro section container" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT ME</div>
        <div className="intro-content">
          <h2>I enjoy solving problems with <span className="accent-text">thoughtful code</span> and purposeful design.</h2>
          <div className="intro-bottom"><p>From custom PHP websites and WordPress builds to modern React and Next.js applications, I work across the stack to create practical digital products. I care about clear structure, reliable functionality and details that make a product feel polished.</p><div className="quick-facts"><div><MapPin size={16}/><span>Delhi, India</span></div><div><BriefcaseBusiness size={16}/><span>4+ years experience</span></div><div><Code2 size={16}/><span>Frontend · Full Stack</span></div></div></div>
        </div>
      </section>

      <section className="work section container" id="work">
        <div className="section-heading"><div><div className="section-kicker"><span>02</span> / SELECTED WORK</div><h2>Things I&apos;ve <span className="muted-text">built.</span></h2></div><p>A selection of personal and client projects, built with a focus on usability and execution.</p></div>
        <div className="project-grid">
          {projects.map((project, i) => <motion.article className={`project-card ${project.featured ? "featured" : ""}`} key={project.number} initial="hidden" whileInView="show" viewport={{once:true, amount:.15}} variants={reveal} transition={{delay:i*.06}}>
            <div className="project-top"><span>{project.number} / 06</span><span className="project-type">{project.type}</span></div>
            <div className="project-visual"><div className="visual-grid"/><div className="visual-window"><div className="window-bar"><i/><i/><i/><span>{project.name.toLowerCase().replaceAll(" ", "-")}</span></div><div className="window-content"><div className="window-line long"/><div className="window-line"/><div className="window-blocks"><i/><i/><i/></div><div className="window-line short"/></div></div><span className="visual-index">{project.number}</span></div>
            <div className="project-info"><div><h3>{project.name}</h3><p>{project.description}</p></div><div className="project-links"><a href={project.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ExternalLink size={17}/></a>{project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label="View GitHub repository"><Github size={17}/></a>}</div></div>
            <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </motion.article>)}
        </div>
      </section>

      <section className="skills section container" id="skills">
        <div className="section-kicker"><span>03</span> / TOOLKIT</div><div className="skills-heading"><h2>My everyday <span className="muted-text">toolkit.</span></h2><p>Technologies I use to plan, build and ship web experiences.</p></div>
        <div className="skills-grid">{skills.map((group, i) => <motion.div className="skill-group" key={group.title} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:i*.08}}><span className="skill-number">0{i+1}</span><h3>{group.title}</h3><div className="tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></motion.div>)}</div>
      </section>

      <section className="experience section container" id="experience">
        <div className="section-heading"><div><div className="section-kicker"><span>04</span> / THE JOURNEY</div><h2>Experience & <span className="muted-text">learning.</span></h2></div><p>Growing through real projects, collaboration and continuous learning.</p></div>
        <div className="timeline">{experience.map((item, i) => <motion.div className="timeline-item" key={item.company} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:i*.08}}><div className="timeline-marker"/><div className="timeline-main"><span className="timeline-period">{item.period}</span><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.note}</p></div><span className="timeline-count">0{i+1}</span></motion.div>)}</div>
        <div className="education"><div className="education-icon"><GraduationCap size={22}/></div><div><span className="timeline-period">EDUCATION</span><h3>B.Tech — Computer Science</h3><p>Maharshi Dayanand University · Pursuing</p><h3 className="diploma-title">Diploma — Civil Engineering</h3><p>Pusa Institute · 2019</p></div></div>
      </section>

      <section className="contact section container" id="contact">
        <div className="section-kicker"><span>05</span> / WHAT&apos;S NEXT?</div><div className="contact-panel"><div className="contact-orb"/><span className="contact-label">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let&apos;s make<br /><span className="muted-text">something matter.</span></h2><a className="button button-primary contact-button" href="mailto:sharmayash4748@gmail.com">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-email">sharmayash4748@gmail.com</div></div>
      </section>

      <footer className="footer container"><a className="brand" href="#home">YS<span>.</span></a><span>Designed & built with care by Yash Sharma.</span><div className="socials"><a href="https://github.com/Gyash8" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/yash-sharma-3641161b8" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:sharmayash4748@gmail.com" aria-label="Email"><Mail size={17}/></a><a href="/Yash-Sharma-Resume.pdf" download aria-label="Download resume"><FileDown size={17}/></a></div><span className="copyright">© 2026</span></footer>
    </main>
  );
}
