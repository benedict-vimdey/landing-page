import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="lp-header">
      <div className="lp-container lp-header-inner">
        <div className="logo">
          <span className="logo-square" />
          <span className="logo-text">LOGO</span>
        </div>

        <nav className="lp-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'active' : undefined}>About us</NavLink>
          <NavLink to="/course" className={({isActive}) => isActive ? 'active' : undefined}>Course</NavLink>
          <NavLink to="/pricing" className={({isActive}) => isActive ? 'active' : undefined}>Pricing</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : undefined}>Contact</NavLink>
        </nav>

        <div className="lp-cta-wrap">
          <button className="cta" type="button" aria-label="Get started">Get Started</button>
        </div>
      </div>
    </header>
  )
}
