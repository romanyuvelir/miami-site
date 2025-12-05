import Hero from '../components/Hero'
import Intro from '../components/Intro'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <div className="top-banner">
        <img className="logo" src="/images/Logo_Miami.png" alt="Логотип сайта" />
      </div>

      <button className="title">
        <img src="/images/title.png" alt="кнопка 2" style={{ width: "100%" }} />
      </button>

      <button className="phone-top">
        <img src="/images/iconPhone.png" alt="кнопка 1" style={{ width: "100%" }} />
      </button>

      <button className="burger-menu">
        <img src="/images/iconBurgerMenu.png" alt="меню" style={{ width: "100%" }} />
      </button>


      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            Miami best <br />
            Real estate <br />
            <span>here</span>
          </h1>
        </div>

        <div className="hero-right">
          <h3>Over 50 years experience in love.</h3>

          <p>Meet Alex Tyskmenov in the “Analysis of mixed works”. Miami places...</p>
          <p>The market leader in real estate since 2010...</p>
          <p>We are always open new buildings...</p>
          <p>Working directly with developers...</p>

          <p><b>We will never be beat.</b></p>
          <p>Guaranteed secure transaction — 100%.</p>
        </div>
      </section>


      {/* GALLERY */}
      <h2 className="section-title">Gallery</h2>
      <div className="section-subtitle">My</div>

      <section className="gallery">
        <div className="gallery-list">

          <div className="gallery-item">
            <img src="/images/gallery1.png" alt="" />
            <div className="gallery-item-title">Marcia Palma / North Miami Beach</div>
          </div>

          <div className="gallery-item">
            <img src="/images/gallery2.png" alt="" />
            <div className="gallery-item-title">Edition Pavillon / Miami Beach</div>
          </div>

          <div className="gallery-item">
            <img src="/images/gallery3.png" alt="" />
            <div className="gallery-item-title">Faena House / Miami Beach</div>
          </div>

        </div>

        <button className="view-all-btn">View all</button>
      </section>


      {/* TESTIMONIALS */}
      <h2 className="section-title">Testimonials</h2>
      <div className="section-subtitle">My</div>

      <section className="testimonials">
        <div className="testimonial-list">

          <div className="testimonial-card">
            <img src="/images/user1.png" alt="" />
            <div className="testimonial-name">Leslie Mckinney</div>
            <div className="testimonial-role">CEO</div>
            <div className="testimonial-text">Nice work. Confident...</div>
          </div>

          <div className="testimonial-card">
            <img src="/images/user2.png" alt="" />
            <div className="testimonial-name">Scarlett Hawkins</div>
            <div className="testimonial-role">Vice President</div>
            <div className="testimonial-text">My local is surrounded...</div>
          </div>

          <div className="testimonial-card">
            <img src="/images/user3.png" alt="" />
            <div className="testimonial-name">Max Henry</div>
            <div className="testimonial-role">Chief Design Officer</div>
            <div className="testimonial-text">Meet my lovely view...</div>
          </div>

        </div>
      </section>


      {/* CONTACT */}
      <h2 className="section-title">Contact us</h2>
      <div className="section-subtitle">My</div>

      <section className="contact-section">
        <div className="contact-left">
          <div><b>Phone:</b><br /> +1 (234) 567-89-00</div>
          <div><b>Address:</b><br /> 420 Lincoln Rd, Miami FL</div>
          <div><b>Email:</b><br /> info@miamirealestate.com</div>
        </div>

        <div className="contact-right">
          <form className="contact-form">
            <input type="text" className="contact-input" placeholder="Name" />
            <input type="email" className="contact-input" placeholder="Email" />
            <textarea className="contact-input" rows="5" placeholder="Message"></textarea>
            <button type="submit" className="contact-submit">Submit</button>
          </form>
        </div>
      </section>


      {/* FOOTER IMAGE */}
      <div className="footer-banner">
        <img src="/images/footerCity.png" alt="Miami footer banner" />
      </div>
    </>
  )
}
