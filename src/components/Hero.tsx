import './Hero.css'
import HeroIllu from '../assets/hero.svg'

export default function Hero() {
  return (
    <section className="lp-hero" role="region" aria-label="Hero">
      <div className="lp-container lp-hero-inner">
        <div className="lp-hero-left">
          <h2 className="eyebrow">BUSINESS</h2>
          <h1 className="hero-title">BUSINESS
            <br />LANDING PAGE</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
            nonummy nibh euismod tincidunt ut laoreet dolore.
          </p>
          <div className="hero-ctas">
            <button className="primary" type="button" aria-label="More info">More Info</button>
          </div>
        </div>
        <div className="lp-hero-right" aria-hidden="false">
          <div className="hero-illu-wrap">
            <img className="hero-illu" src={HeroIllu} alt="People collaborating at a table" />
          </div>
        </div>
      </div>
      {/* decorative wave for separation */}
      <svg className="hero-wave" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 C300,100 900,0 1200,80 L1200,120 L0,120 Z" fill="#f3f4ff"/>
      </svg>
    </section>
  )
}
