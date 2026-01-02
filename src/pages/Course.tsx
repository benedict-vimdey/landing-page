

export default function Course() {
  return (
    <main className="page-main lp-container">
      <div className="page-inner">
        <header>
          <h2 id="course">Course</h2>
          <p className="lead">Explore our structured course material designed to help you ship faster.</p>
        </header>

        <section className="page-grid course-grid">
          <div>
            <h3>Overview</h3>
            <p>Short lessons, practical examples and projects to help you learn by doing.</p>
          </div>
          <div>
            <h3>Topics</h3>
            <ul>
              <li>Design fundamentals</li>
              <li>React & TypeScript</li>
              <li>Performance & accessibility</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  )
}
