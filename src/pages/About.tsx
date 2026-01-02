
export default function About() {
  return (
    <main className="page-main lp-container">
      <div className="page-inner">
        <header>
          <h2 id="about">About us</h2>
          <p className="lead">We are a small team building great landing pages — focused on clarity, speed and good UX.</p>
        </header>

        <section className="content">
          <p>
            Our approach is pragmatic: we design components that are reusable, accessible and responsive.
          </p>
          <ul>
            <li>Design systems and reusable components</li>
            <li>Performance and accessibility first</li>
            <li>Fast iterations with HMR and Vite</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
