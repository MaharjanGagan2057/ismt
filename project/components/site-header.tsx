import { ArrowRight, GraduationCap, MapPin, Menu } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Student Life', href: '#student-life' },
]

export function SiteHeader() {
  return <header className="site-header"><div className="utility-bar"><div className="container utility-inner"><span><MapPin size={13} /> KATHMANDU, NEPAL</span><div><span>YOUR FUTURE, WITHOUT LIMITS</span><a href="https://ismt.edu.np/" target="_blank" rel="noreferrer">Visit official website <ArrowRight size={13} /></a></div></div></div><div className="container nav-inner"><a className="brand" href="#home" aria-label="ISMT College home"><span className="brand-mark"><GraduationCap size={27} /></span><span><strong>ISMT</strong><small>COLLEGE</small></span></a><nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</nav><a className="nav-cta" href="#admissions">Enquire now <ArrowRight size={16} /></a><details className="mobile-menu"><summary aria-label="Open navigation menu"><Menu size={25} /></summary><nav aria-label="Mobile navigation">{links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<a href="#contact">Contact</a></nav></details></div></header>
}
