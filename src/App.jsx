import { useEffect, useRef, useState } from 'react';
import eliteCodeBrand from './assets/elite-code-brand.jpg';

const focusAreas = [
  {
    title: 'AI & Machine Learning',
    description:
      'Exploring intelligent systems, models, and software that turns data into practical decisions.',
  },
  {
    title: 'Agentic AI',
    description:
      'Building agent-based workflows and systems that can reason through tasks and automate processes.',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Creating complete applications from front-end interfaces to backend logic and product flows.',
  },
  {
    title: 'E-Commerce',
    description:
      'Designing digital storefronts and commerce experiences that connect product and customer value.',
  },
  {
    title: 'Web3',
    description:
      'Learning and building in decentralized systems, blockchain-enabled experiences, and emerging web technology.',
  },
];

const websiteProjects = [
  {
    title: 'Gifted Hands Stitches',
    description:
      'A fashion website for African clothing, with a focus on tailoring, collections, and craftsmanship.',
    url: 'https://gifted-hands-stitches.vercel.app/',
    preview: '/images/projects/gifted-hands-stitches.jpg',
    tags: ['Fashion', 'Website'],
  },
  {
    title: 'Philico Furnishing Company',
    description:
      'A website for a furnishing company and its furniture catalogue.',
    url: 'https://philico-furnishing-company.vercel.app/',
    preview: '/images/projects/philico-furnishing-company.jpg',
    tags: ['Furniture', 'Company website'],
  },
  {
    title: 'DYK Bills Concept',
    description: 'A footwear website for DYK Bills Concept.',
    url: 'https://dyk-bills-concept.vercel.app/',
    preview: '/images/projects/dyk-bills-concept.jpg',
    tags: ['Footwear', 'Website'],
  },
  {
    title: 'OULAD Behavioral Discovery Public Dashboard',
    description:
      'An aggregate-only OULAD behavioral summary dashboard showing cohort, withdrawal, and engagement-persona summaries. No student-level records or identifiers are included.',
    url: 'https://oulad-behavioral-discovery-publicda.vercel.app/',
    preview: '/images/projects/oulad-behavioral-discovery.jpg',
    tags: ['OULAD', 'Dashboard'],
  },
  {
    title: 'Feddy Cosmic Match',
    description: 'A five-step compatibility calculator.',
    url: 'https://floral-sound-d388.feddypuppi.workers.dev/',
    preview: '/images/projects/feddy-cosmic-match.jpg',
    tags: ['Compatibility calculator', 'Web'],
  },
  {
    title: 'Feddy Suite',
    description:
      'A digital workspace prototype featuring an interactive quotes experience and an Android app.',
    url: 'https://feddy-suite.vercel.app/',
    preview: '/images/projects/feddy-suite.jpg',
    tags: ['Web', 'Android'],
  },
  {
    title: 'LuxeStay',
    description:
      'A hotel discovery and booking website with hotel categories, search, and booking flows.',
    url: 'https://luxestay-pi.vercel.app/',
    preview: '/images/projects/luxestay.jpg',
    tags: ['Hospitality', 'Booking'],
  },
];

const applications = [
  {
    title: 'CampusPulse AI',
    description:
      'Matches Nigerian students with scholarships, internships, hackathons, and fellowships from a manually curated opportunity bank. Rule-based rankings explain why an opportunity matches and which requirements still need checking.',
    url: 'https://campuspulse-ai-smoky.vercel.app/',
    preview: '/images/projects/campuspulse-ai.jpg',
    tags: ['Web app', 'Android test build', 'Rule-based matching'],
    linksClassName: 'application-actions',
    links: [
      {
        label: 'Launch Web App',
        url: 'https://campuspulse-ai-smoky.vercel.app/',
        icon: '↗',
        className: 'button button-primary',
      },
      {
        label: 'Download Android APK',
        url: 'https://campuspulse-ai-smoky.vercel.app/downloads/campuspulse-ai.apk',
        icon: '↓',
        className: 'button button-secondary',
      },
    ],
  },
  {
    title: 'Solana Giveaway Verifier',
    description:
      'A Solana Devnet app for locking giveaway funds and verifying payouts or refunds on-chain. Winner selection is handled by the organizer.',
    url: 'https://solana-giveaway-verifier.vercel.app/',
    preview: '/images/projects/solana-giveaway-verifier.jpg',
    tags: ['Solana', 'Devnet', 'Web3'],
  },
];

const desktopApplication = {
  title: 'Automated File Organizer',
  description:
    'A Windows file organizer with sorting by type, name, and size, plus background monitoring for newly added files.',
  url: 'https://github.com/enochazariah/DesktopFileOrganizer-App/releases/download/v1.0.0/mysetup.exe',
  repository: 'https://github.com/enochazariah/DesktopFileOrganizer-App',
  tags: ['Windows', 'Desktop app', 'Automation'],
};

const certifications = [
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    date: 'August 17, 2026',
    preview: '/images/certifications/previews/certificate-01.jpg',
  },
  {
    title: 'AI Agents and Agentic AI with Python & Generative AI',
    issuer: 'Vanderbilt University · Coursera',
    date: 'September 29, 2026',
    preview: '/images/certifications/previews/certificate-02.jpg',
  },
  {
    title: 'Neural Networks and Deep Learning',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'October 10, 2026',
    preview: '/images/certifications/previews/certificate-03.jpg',
  },
  {
    title: 'Unsupervised Learning, Recommenders, Reinforcement Learning',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    date: 'September 17, 2026',
    preview: '/images/certifications/previews/certificate-04.jpg',
  },
  {
    title: 'Python Developer Certification',
    issuer: 'freeCodeCamp',
    date: 'August 20, 2026',
    preview: '/images/certifications/certificate-05.png',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    date: 'October 30, 2026',
    preview: '/images/certifications/previews/certificate-06.jpg',
    verificationUrl:
      'https://coursera.org/verify/specialization/NZJIUOJ9FIB8',
  },
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    date: 'October 30, 2026',
    preview: '/images/certifications/previews/certificate-07.jpg',
    verificationUrl: 'https://coursera.org/verify/RYOEZOZ6TA6X',
  },
];

const hackathons = [
  {
    event: 'WarriorHacks 2.0 · MVP',
    title: 'CampusPulse AI',
    description:
      'Matches Nigerian students with scholarships, internships, and hackathons from a manually curated opportunity bank. Its rule-based rankings explain why an opportunity matches and what requirements still need checking.',
    image: '/images/hackathons/campuspulse-ai-thumbnail.png',
    links: [
      { label: 'Live App', url: 'https://campuspulse-ai-smoky.vercel.app/' },
      {
        label: 'Download Test APK',
        url: 'https://campuspulse-ai-smoky.vercel.app/downloads/campuspulse-ai.apk',
      },
    ],
    technologies: ['Web App', 'Android Test Build', 'Rule-Based Matching'],
  },
  {
    event: 'Colosseum Online Hackathon · Sep 14–Oct 12, 2026',
    title: 'Crypto Worlds Fair',
    description:
      'The supplied exhibitor pass identifies the Crypto Worlds Fair as an online hackathon hosted by Colosseum.',
    image: '/images/hackathons/crypto-worlds-fair-feddycoddy.png',
    links: [],
    technologies: [],
  },
  {
    event: 'Recent Hackathon Submission',
    title: 'Feddy Study Coach',
    description:
      'An AI-powered learning platform with Tutor Chat, PDF Hub, Research & Video, and Active Recall.',
    built:
      'Built with Django and React using a multi-agent architecture and Amazon Bedrock Claude Sonnet 4.6.',
    links: [
      {
        label: 'View Repository',
        url: 'https://github.com/enochazariah/feddy-study-coach.git',
      },
    ],
    technologies: [
      'Django',
      'React',
      'Multi-Agent Architecture',
      'Amazon Bedrock Claude Sonnet 4.6',
    ],
  },
  {
    event: 'Submitted · Nebius x NVIDIA Global AI Hackathon',
    title: 'ReliefMesh',
    description:
      'FastAPI backend with a typed modular agent architecture, Nebius Token Factory adapter, and allowlisted tool registry.',
    links: [
      {
        label: 'View Repository',
        url: 'https://github.com/enochazariah/ReliefMesh.git',
      },
    ],
    technologies: [
      'FastAPI',
      'Typed Agent Architecture',
      'Nebius Token Factory',
      'Allowlisted Tools',
    ],
  },
];

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Vite', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Django', 'Django REST Framework', 'Node.js', 'Express.js'],
  },
  {
    title: 'Data & AI',
    skills: [
      'Supabase',
      'SQLite',
      'PostgreSQL',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'AI',
      'Machine Learning',
      'Agentic Systems',
      'Web3',
    ],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub'],
  },
];

const socialLinks = [
  {
    label: 'YouTube',
    url: 'https://youtube.com/@elite_code_7',
    color: '#ff0000',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    label: 'TikTok',
    url: 'https://www.tiktok.com/@elite__code',
    color: '#25f4ee',
    path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  },
  {
    label: 'X',
    url: 'https://x.com/elite___code',
    color: '#f1f5ee',
    path: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/elite___code',
    color: '#e4405f',
    path: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
  { label: 'GitHub', url: 'https://github.com/enochazariah' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/enoch-azariah-3b397722a/recent-activity/all/',
  },
];

function SocialIcon({ link }) {
  return (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={link.path} />
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-preview">
        <img
          src={project.preview}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
        />
        <a
          className="preview-open"
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live website`}
        >
          ↗
        </a>
      </div>
      <div className="project-card-content">
        <div className="project-card-heading">
          <h3>{project.title}</h3>
          <span className="project-index" aria-hidden="true">
            ↗
          </span>
        </div>
        <p>{project.description}</p>
        <div className="project-meta">
          {project.tags.map((tag) => (
            <span key={`${project.title}-${tag}`}>{tag}</span>
          ))}
        </div>
        {project.links ? (
          <div
            className={`project-links ${project.linksClassName ?? ''}`.trim()}
          >
            {project.links.map((link) => (
              <a
                key={link.label}
                className={link.className}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}{' '}
                <span aria-hidden="true">{link.icon ?? '↗'}</span>
              </a>
            ))}
          </div>
        ) : (
          <a
            className="live-demo-link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function App() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const certificateDialog = useRef(null);

  useEffect(() => {
    const dialog = certificateDialog.current;
    if (!dialog) return;

    if (selectedCertificate && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCertificate && dialog.open) {
      dialog.close();
    }
  }, [selectedCertificate]);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedCertificate(null);
      }
    };

    window.addEventListener('keydown', closeOnEscape, true);
    return () => window.removeEventListener('keydown', closeOnEscape, true);
  }, [selectedCertificate]);

  return (
    <div id="top">
      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand-lockup" href="#top" aria-label="Elite Code, back to top">
            <span className="logo" aria-hidden="true">
              EC
            </span>
            <span>Elite Code</span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#work">Websites</a>
            <a href="#applications">Applications</a>
            <a href="#desktop-applications">Desktop</a>
            <a href="#certifications">Certificates</a>
            <a href="#hackathons">Hackathons</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-contact" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-layout">
            <div className="hero-content">
              <p className="eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Elite Code · Software &amp; Product Builder
              </p>
              <h1>
                Computer
                <br />
                <span>Engineer.</span>
              </h1>
              <p className="hero-specialties">
                Computer Engineer <span>·</span> Freelance Developer <span>·</span>{' '}
                Software Developer <span>·</span> AI &amp; Machine Learning Enthusiast.
              </p>
              <p className="hero-description">
                Building practical software and exploring intelligent systems,
                digital products, and emerging technologies.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-secondary" href="#contact">
                  Get in touch
                </a>
              </div>
              <div className="hero-footnote">
                <span>Independent builder</span>
                <span aria-hidden="true">·</span>
                <span>Open to meaningful collaboration</span>
              </div>
            </div>
            <div className="hero-portrait-wrap">
              <div className="hero-portrait-frame">
                <img
                  src={eliteCodeBrand}
                  alt="Elite Code brand illustration"
                  fetchPriority="high"
                />
              </div>
              <div className="portrait-caption">
                <span>EC</span>
                <span>Software · AI · Digital products</span>
              </div>
              <div className="portrait-orbit" aria-hidden="true" />
            </div>
            <a className="scroll-cue" href="#about">
              Scroll to explore <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-section">
            <div className="section-heading">
              <p className="eyebrow">About</p>
              <h2>Building software with intention.</h2>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p>
                  I am a Computer Engineer and Freelance Developer building
                  software projects and exploring the intersections of AI,
                  machine learning, full-stack development, e-commerce, and Web3.
                </p>
                <p>
                  My work is focused on creating practical digital products,
                  learning through hands-on building, and expanding my technical
                  capability across modern software and emerging technologies.
                </p>
              </div>
              <aside className="about-panel">
                <p className="eyebrow">Currently exploring</p>
                <ul>
                  <li>AI &amp; machine learning</li>
                  <li>Agentic systems</li>
                  <li>Full-stack application development</li>
                  <li>E-commerce experiences</li>
                  <li>Web3 exploration</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="focus" className="section focus-section">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Areas of focus</p>
                <h2>Curiosity, applied to real work.</h2>
              </div>
              <p className="section-aside">
                I learn by building and keep exploring the tools, systems, and
                ideas shaping modern software.
              </p>
            </div>
            <div className="focus-grid">
              {focusAreas.map((area) => (
                <article className="focus-card" key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Technical skills</p>
              <h2>Tools I work and learn with.</h2>
              <p className="section-intro">
                A working toolkit across product development, data, and
                intelligent systems. Experience varies by technology.
              </p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skills-list">
                    {group.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Featured websites &amp; projects</p>
                <h2>Real work, out in the world.</h2>
              </div>
              <p className="section-aside">
                Published projects, shown directly from their live websites.
                Open a demo to explore the full experience.
              </p>
            </div>
            <div className="project-grid">
              {websiteProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="applications" className="section applications-section">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Applications</p>
                <h2>Useful products for everyday needs.</h2>
              </div>
              <p className="section-aside">
                Web and mobile application work, kept distinct from desktop
                software.
              </p>
            </div>
            <div className="application-grid">
              {applications.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="desktop-applications"
          className="section desktop-section"
        >
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Desktop applications</p>
                <h2>Software built for the desktop.</h2>
              </div>
              <p className="section-aside">
                A separate home for installed desktop software.
              </p>
            </div>
            <article className="desktop-card">
              <div className="desktop-preview">
                <span className="desktop-window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <div className="desktop-preview-content">
                  <p>Windows desktop app · v1.0</p>
                </div>
              </div>
              <div className="desktop-copy">
                <p className="project-label">Windows · File management</p>
                <h3>{desktopApplication.title}</h3>
                <p>{desktopApplication.description}</p>
                <div className="project-meta">
                  {desktopApplication.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="desktop-actions">
                  <a
                    className="button button-primary"
                    href={desktopApplication.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download for Windows (v1.0){' '}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="button button-secondary"
                    href={desktopApplication.repository}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="certifications"
          className="section certification-section"
        >
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Certifications</p>
                <h2>Learning, recognized.</h2>
              </div>
              <p className="section-aside">
                Select any certificate to view its original, high-resolution
                image preview.
              </p>
            </div>
            <div className="certification-grid">
              {certifications.map((certification) => (
                <article className="certification-card" key={certification.title}>
                  <button
                    className="certificate-button"
                    type="button"
                    onClick={() => setSelectedCertificate(certification)}
                    aria-label={`View ${certification.title} certificate`}
                  >
                    <span className="certification-preview">
                      <img
                        src={certification.preview}
                        alt=""
                        loading="lazy"
                      />
                      <span className="certificate-view">
                        View certificate <span aria-hidden="true">↗</span>
                      </span>
                    </span>
                  </button>
                  <div className="certification-info">
                    <p className="project-label">{certification.issuer}</p>
                    <h3>{certification.title}</h3>
                    <p className="certificate-date">{certification.date}</p>
                    {certification.verificationUrl && (
                      <a
                        className="certificate-verify-link"
                        href={certification.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Verify certificate <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <dialog
          className="certificate-dialog"
          ref={certificateDialog}
          onCancel={(event) => {
            event.preventDefault();
            setSelectedCertificate(null);
          }}
          onClose={() => setSelectedCertificate(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCertificate(null);
            }
          }}
        >
          {selectedCertificate && (
            <div className="certificate-dialog-content">
              <div className="certificate-dialog-heading">
                <div>
                  <p className="project-label">
                    {selectedCertificate.issuer} · {selectedCertificate.date}
                  </p>
                  <h2>{selectedCertificate.title}</h2>
                </div>
                <button
                  className="dialog-close"
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                  autoFocus
                >
                  ×
                </button>
              </div>
              <img
                className="certificate-large"
                src={selectedCertificate.preview}
                alt={`${selectedCertificate.title}, issued by ${selectedCertificate.issuer} on ${selectedCertificate.date}`}
              />
            </div>
          )}
        </dialog>

        <section id="hackathons" className="section hackathon-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Hackathons &amp; achievements</p>
              <h2>Building, learning, and showing up.</h2>
            </div>
            <div className="hackathon-feature-grid">
              {hackathons.slice(0, 2).map((hackathon) => (
                <article className="hackathon-card" key={hackathon.title}>
                  <img
                    src={hackathon.image}
                    alt={`${hackathon.title} project artwork`}
                    loading="lazy"
                  />
                  <div className="hackathon-card-content">
                    <p className="project-label">{hackathon.event}</p>
                    <h3>{hackathon.title}</h3>
                    <p>{hackathon.description}</p>
                    <div className="project-meta">
                      {hackathon.technologies.map((technology) => (
                        <span key={`${hackathon.title}-${technology}`}>
                          {technology}
                        </span>
                      ))}
                    </div>
                    <div className="hackathon-actions">
                      {hackathon.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="achievement-list">
              {hackathons.slice(2).map((hackathon) => (
                <article className="achievement-entry" key={hackathon.title}>
                  <div className="achievement-marker" aria-hidden="true" />
                  <div className="achievement-copy">
                    <p className="project-label">{hackathon.event}</p>
                    <h3>{hackathon.title}</h3>
                    <p>{hackathon.description}</p>
                    {hackathon.built && <p>{hackathon.built}</p>}
                    <div className="project-meta">
                      {hackathon.technologies.map((technology) => (
                        <span key={`${hackathon.title}-${technology}`}>
                          {technology}
                        </span>
                      ))}
                    </div>
                    <div className="hackathon-actions">
                      {hackathon.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Services</p>
              <h2>What I can help bring to life.</h2>
              <p className="section-intro">
                Freelance development shaped by practical projects and an
                interest in useful, thoughtful software.
              </p>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <h3>Websites &amp; digital storefronts</h3>
                <p>
                  Responsive websites and e-commerce experiences for products,
                  services, and ideas.
                </p>
              </article>
              <article className="service-card">
                <h3>Full-stack software</h3>
                <p>
                  Front-end interfaces, backend logic, and connected product
                  flows.
                </p>
              </article>
              <article className="service-card">
                <h3>Data &amp; intelligent systems</h3>
                <p>
                  Exploratory AI, machine learning, and data-driven software
                  projects.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-content">
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build something useful.</h2>
            <p>
              I develop software solutions and intelligent digital products,
              with a focus on artificial intelligence and emerging technologies.
              I welcome opportunities to collaborate, contribute to impactful
              projects, and build solutions that create meaningful value.
            </p>
            <a className="button button-primary contact-email" href="mailto:elitecode070@gmail.com">
              elitecode070@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <h3 className="social-heading">Connect With Me</h3>
            <div className="social-links" aria-label="Social media profiles">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  className="social-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${link.label} profile in a new tab`}
                  style={
                    link.color ? { '--brand-color': link.color } : undefined
                  }
                >
                  {link.path && <SocialIcon link={link} />}
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="logo footer-logo" href="#top" aria-label="Elite Code, back to top">
            EC
          </a>
          <span>© 2026 Elite Code</span>
          <div className="footer-social-links" aria-label="Social media profiles">
            {socialLinks
              .filter((link) => link.path)
              .map((link) => (
                <a
                  key={link.label}
                  className="footer-social-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${link.label} profile in a new tab`}
                  title={link.label}
                  style={{ '--brand-color': link.color }}
                >
                  <SocialIcon link={link} />
                </a>
              ))}
          </div>
          <span>Computer Engineer · Freelance Developer</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
