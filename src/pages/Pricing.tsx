

export default function Pricing() {
  return (
    <main className="page-main lp-container">
      <div className="page-inner">
        <header>
          <h2 id="pricing">Pricing</h2>
          <p className="lead">Simple, predictable pricing for teams of any size.</p>
        </header>

        <section className="page-grid pricing-grid">
          <article className="card plan">
            <h3>Basic</h3>
            <p className="price">Free</p>
            <ul>
              <li>1 project</li>
              <li>Community support</li>
            </ul>
          </article>
          <article className="card plan">
            <h3>Pro</h3>
            <p className="price">$12 / mo</p>
            <ul>
              <li>Unlimited projects</li>
              <li>Email support</li>
            </ul>
          </article>
          <article className="card plan">
            <h3>Business</h3>
            <p className="price">Contact us</p>
            <ul>
              <li>Priority support</li>
              <li>Custom contracts</li>
            </ul>
          </article>
        </section>
      </div>
    </main>
  )
}
