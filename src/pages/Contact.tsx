

export default function Contact() {
  return (
    <main className="page-main lp-container">
      <div className="page-inner">
        <header>
          <h2 id="contact">Contact</h2>
          <p className="lead">Have a question? Send us a message and we'll get back to you.</p>
        </header>

        <section className="contact-grid page-grid">
          <form className="contact-form">
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="How can we help?" />
            </label>
            <button type="submit" className="primary">Send message</button>
          </form>

          <div className="contact-info">
            <h3>Office</h3>
            <p>123 Example St, Suite 100<br/>City, Country</p>
          </div>
        </section>
      </div>
    </main>
  )
}
