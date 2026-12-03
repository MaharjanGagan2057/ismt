import { ArrowDown, ArrowRight, BookOpen, BriefcaseBusiness, Globe2, GraduationCap, MapPin, Monitor, Sparkles, Users } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

const studyAreas = [
  { icon: Monitor, number: '01', name: 'Computing & IT', description: 'Turn curiosity into capability in a world shaped by technology.', tag: 'TECHNOLOGY' },
  { icon: BriefcaseBusiness, number: '02', name: 'Business & Management', description: 'Build the confidence and perspective to lead what comes next.', tag: 'BUSINESS' },
  { icon: Globe2, number: '03', name: 'Hospitality Management', description: 'Develop a global outlook in a people-first, fast-moving industry.', tag: 'HOSPITALITY' },
]

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><div className="eyebrow"><span />{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function Hero() {
  return <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="hero-image" />
    <div className="hero-content container">
      <div className="hero-kicker"><span /> YOUR FUTURE STARTS HERE</div>
      <h1 id="hero-title">A bigger future<br /><em>begins here.</em></h1>
      <p>Dream bigger. Go further. Discover an education that prepares you for a world of possibilities.</p>
      <div className="hero-actions"><a className="button button-gold" href="#programmes">Explore programmes <ArrowRight size={18} /></a><a className="button button-outline" href="#about">Discover ISMT <ArrowRight size={18} /></a></div>
    </div>
    <div className="hero-bottom container"><span>ISMT COLLEGE <b>/</b> KATHMANDU, NEPAL</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={15} /></a></div>
  </section>
}

function Intro() {
  return <section className="intro section" id="about"><div className="container intro-grid"><div><div className="eyebrow"><span /> WELCOME TO ISMT</div><h2>Education for a<br /><em>world of opportunity.</em></h2></div><div className="intro-copy"><p className="intro-lead">Your ambition deserves a place to grow.</p><p>At ISMT College, learning goes beyond the classroom. We bring together a supportive community, practical learning and a global perspective to help you shape a future that is yours.</p><a className="text-link" href="#student-life">Get to know ISMT <ArrowRight size={17} /></a></div></div></section>
}

function Programmes() {
  return <section className="programmes section" id="programmes"><div className="container"><div className="section-top"><SectionHeading eyebrow="FIND YOUR PATH" title="Learn with purpose." description="Explore areas of study designed to help you move confidently towards your ambitions." /><a className="text-link desktop-link" href="https://ismt.edu.np/" target="_blank" rel="noreferrer">View college website <ArrowRight size={17} /></a></div><div className="programme-grid">{studyAreas.map(({icon: Icon, number, name, description, tag}) => <article className="programme-card" key={name}><div className="card-top"><span className="card-icon"><Icon size={25} strokeWidth={1.5} /></span><span className="card-number">{number}</span></div><span className="card-tag">{tag}</span><h3>{name}</h3><p>{description}</p><a href="https://ismt.edu.np/" target="_blank" rel="noreferrer" aria-label={`Explore ${name} on the ISMT website`}>Explore this area <ArrowRight size={17} /></a></article>)}</div><p className="programme-note">Programme availability and entry requirements may vary. Visit the official college website for the latest details.</p></div></section>
}

function StudentLife() {
  return <section className="student section" id="student-life"><div className="container student-grid"><div className="student-image"><img src="/images/student-life.png" alt="Students collaborating in a college library" /><div className="image-label"><Sparkles size={20} /><span>MORE THAN A DEGREE<br /><strong>A place to belong.</strong></span></div></div><div className="student-content"><SectionHeading eyebrow="THE ISMT EXPERIENCE" title="A community that moves you forward." description="The best experiences happen when people come together. Find your people, discover new perspectives and make the most of every opportunity." /><div className="feature-list"><div><span><Users size={21} /></span><p><strong>Find your community</strong>Learn alongside people who inspire and support you.</p></div><div><span><BookOpen size={21} /></span><p><strong>Learn beyond the classroom</strong>Connect ideas with practical, real-world experiences.</p></div><div><span><Globe2 size={21} /></span><p><strong>Think globally</strong>Build the perspective to take your ambitions further.</p></div></div><a className="text-link" href="#admissions">Start your journey <ArrowRight size={17} /></a></div></div></section>
}

function Admissions() {
  return <section className="admissions" id="admissions"><div className="container admissions-inner"><div><div className="eyebrow light"><span /> YOUR NEXT CHAPTER</div><h2>Ready to make your<br /><em>next move?</em></h2><p>Take the first step towards a future full of possibilities. Explore your options and connect with ISMT.</p></div><div className="admissions-actions"><a className="button button-gold" href="https://ismt.edu.np/" target="_blank" rel="noreferrer">Explore admissions <ArrowRight size={18} /></a><a className="admissions-link" href="#contact">Get in touch <ArrowRight size={17} /></a></div></div></section>
}

function Footer() {
  return <footer id="contact"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark"><GraduationCap size={26} /></span><span><strong>ISMT</strong><small>COLLEGE</small></span></a><p>Inspiring ambition. Creating opportunity. Shaping futures in Kathmandu and beyond.</p><div className="footer-location"><MapPin size={16} /> Kathmandu, Nepal</div></div><div className="footer-links"><div><strong>EXPLORE</strong><a href="#about">About us</a><a href="#programmes">Programmes</a><a href="#student-life">Student life</a></div><div><strong>GET STARTED</strong><a href="#admissions">Admissions</a><a href="https://ismt.edu.np/" target="_blank" rel="noreferrer">Official website</a><a href="https://ismt.edu.np/" target="_blank" rel="noreferrer">Contact the college</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ISMT College. All rights reserved.</span><span>Made for brighter futures.</span></div></footer>
}

export default function Page() {
  return <><SiteHeader /><main><Hero /><div className="trust-strip"><div className="container trust-inner"><div><GraduationCap size={23} /><span>Education with <strong>global perspective</strong></span></div><div><BriefcaseBusiness size={22} /><span>Learning for <strong>real-world careers</strong></span></div><div><Users size={22} /><span>A community that <strong>supports you</strong></span></div></div></div><Intro /><Programmes /><StudentLife /><Admissions /></main><Footer /></>
}
