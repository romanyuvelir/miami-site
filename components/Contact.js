export default function Contact() {
  return (
    <section className="contact container">
      <h2>Contact us</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <p><strong>Address:</strong> 123 Miami St.</p>
          <p><strong>Phone:</strong> +1 234 567 890</p>
          <p><strong>Email:</strong> info@example.com</p>
        </div>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="Message" rows={4}></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  )
}
