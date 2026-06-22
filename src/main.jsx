import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  X
} from 'lucide-react';
import './styles.css';


function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.27 9.27 0 0 1 12 6.96c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10.14 10.14 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

const profile = {
  name: 'Erdinus',
  title: 'Informatics Student & Accounting Staff',
  location: 'Indonesia',
  email: 'erdinus19@gmail.com',
  whatsapp: 'https://wa.me/6280000000000',
  github: 'https://github.com/erdthedev',
  tagline:
    'Saya membangun website dan aplikasi web yang rapi, mudah digunakan, dan membantu pekerjaan menjadi lebih terstruktur.',
  summary:
    'Berpengalaman di bidang accounting, administrasi, dan pengembangan web. Fokus saya adalah membuat solusi digital yang sederhana, fungsional, dan siap dipakai.'
};

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Vite',
  'Supabase',
  'Vercel',
  'Cloudflare Pages',
  'Accounting',
  'Administration'
];

const projects = [
  {
    title: 'UangKu App',
    category: 'Finance Web App',
    description:
      'Aplikasi pencatatan keuangan pribadi dengan fitur pemasukan, pengeluaran, laporan, blog, dan premium flow.',
    stack: ['Vite', 'JavaScript', 'Supabase', 'Vercel'],
    link: 'https://uangku-vercel.vercel.app/'
  },
  {
    title: 'Company Profile Website',
    category: 'Business Website',
    description:
      'Konsep website perusahaan yang modern, responsif, dan bisa dikembangkan dengan halaman admin.',
    stack: ['React', 'Vite', 'Responsive UI'],
    link: '#contact'
  },
  {
    title: 'Portfolio Builder Concept',
    category: 'SaaS Idea',
    description:
      'Ide platform pembuat portofolio online untuk mahasiswa, fresh graduate, dan pekerja yang ingin punya link profesional.',
    stack: ['React', 'Supabase', 'Product Design'],
    link: '#contact'
  }
];

const experiences = [
  {
    role: 'Accounting Staff',
    place: 'Professional Work Experience',
    period: 'Current',
    description:
      'Mengelola pekerjaan administrasi dan accounting, membantu pencatatan, koordinasi data, serta pelaporan internal.'
  },
  {
    role: 'Informatics Student',
    place: 'S1 Informatika',
    period: 'Current',
    description:
      'Mempelajari pengembangan sistem, pemrograman, database, dan penerapan teknologi untuk kebutuhan bisnis.'
  },
  {
    role: 'Web Developer',
    place: 'Personal Projects',
    period: '2025 - Now',
    description:
      'Membangun berbagai web app sederhana sampai menengah dengan fokus pada fungsi, tampilan, dan deploy production.'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(() => localStorage.getItem('theme') === 'dark');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const navItems = [
    ['Tentang', '#about'],
    ['Skill', '#skills'],
    ['Project', '#projects'],
    ['Pengalaman', '#experience'],
    ['Kontak', '#contact']
  ];

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Back to home">
          <span className="brand-mark">E</span>
          <span>Erdinus</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-button" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-content">
            <div className="eyebrow"><Sparkles size={16} /> Available for Web Projects</div>
            <h1>Hi, saya {profile.name}. Saya membangun web yang rapi, cepat, dan mudah dipakai.</h1>
            <p className="hero-text">{profile.tagline}</p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                Lihat Project <ArrowRight size={18} />
              </a>
              <a className="btn secondary" href={`mailto:${profile.email}`}>
                Hubungi Saya
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="avatar">E</div>
            <h2>{profile.name}</h2>
            <p>{profile.title}</p>
            <div className="info-list">
              <span><MapPin size={16} /> {profile.location}</span>
              <span><Mail size={16} /> {profile.email}</span>
              <span><GithubIcon size={16} /> github.com/erdthedev</span>
            </div>
          </aside>
        </section>

        <section id="about" className="section section-pad">
          <div className="section-heading">
            <span>About Me</span>
            <h2>Tentang Saya</h2>
          </div>
          <div className="about-grid">
            <p>{profile.summary}</p>
            <div className="stat-card"><strong>3+</strong><span>Area Skill: Accounting, Admin, Web</span></div>
            <div className="stat-card"><strong>5+</strong><span>Project & konsep digital</span></div>
          </div>
        </section>

        <section id="skills" className="section section-pad compact">
          <div className="section-heading">
            <span>Skills</span>
            <h2>Skill Utama</h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section id="projects" className="section section-pad">
          <div className="section-heading">
            <span>Portfolio</span>
            <h2>Project Pilihan</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span>{project.category}</span>
                  <Code2 size={20} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <a href={project.link} target={project.link.startsWith('http') ? '_blank' : '_self'} rel="noreferrer">
                  View Project <ExternalLink size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section section-pad compact">
          <div className="section-heading">
            <span>Experience</span>
            <h2>Pengalaman</h2>
          </div>
          <div className="timeline">
            {experiences.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-icon"><BriefcaseBusiness size={18} /></div>
                <div>
                  <span>{item.period}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.place}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-pad compact">
          <div className="value-grid">
            <div><ShieldCheck size={24} /><h3>Rapi</h3><p>Struktur halaman jelas dan mudah dibaca.</p></div>
            <div><Database size={24} /><h3>Siap Dikembangkan</h3><p>Bisa ditambah database, admin panel, atau CMS.</p></div>
            <div><GraduationCap size={24} /><h3>Terus Belajar</h3><p>Fokus upgrade skill lewat project nyata.</p></div>
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div>
            <span className="eyebrow">Contact</span>
            <h2>Tertarik bekerja sama?</h2>
            <p>Kirim pesan untuk project website, portfolio, company profile, atau web app sederhana.</p>
          </div>
          <div className="contact-actions">
            <a className="btn primary" href={`mailto:${profile.email}`}><Mail size={18} /> Email Saya</a>
            <a className="btn secondary" href={profile.github} target="_blank" rel="noreferrer"><GithubIcon size={18} /> GitHub</a>
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Erdinus. Built with React + Vite for Cloudflare Pages.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
