import { NAV_LINKS, SITE_BRAND } from '../data/siteData'
import { NavLink } from '../router'

const CURRENT_YEAR = new Date().getFullYear()

function Footer({ onOpenEnquiry }) {
  return (
    <footer className="site-footer site-footer-rich" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand-col">
            <div className="footer-brand-lockup">
              <span className="brand-mark" aria-hidden="true">S</span>
              <div>
                <p className="footer-brand-title">{SITE_BRAND.fullName}</p>
                <span className="footer-brand-sub">Academy &amp; Creative Studio</span>
              </div>
            </div>
            <p className="footer-about-text">
              Practical computer training, job-oriented IT courses, and an in-house Creative
              Studio for YouTube entertainment, wedding films, and promotional video editing.
            </p>
            <div className="footer-socials" aria-label="Social channels">
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
                YouTube
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
                Instagram
              </a>
              <a href="#whatsapp" onClick={(e) => e.preventDefault()} aria-label="WhatsApp">
                WhatsApp
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-link-list">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} activeClassName="is-active">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Courses &amp; Studio</h3>
            <ul className="footer-link-list">
              <li>
                <NavLink to="/academy" activeClassName="">
                  Computer Basics &amp; AI
                </NavLink>
              </li>
              <li>
                <NavLink to="/academy" activeClassName="">
                  Tally Prime with GST
                </NavLink>
              </li>
              <li>
                <NavLink to="/academy" activeClassName="">
                  Full-Stack Web Design
                </NavLink>
              </li>
              <li>
                <NavLink to="/academy" activeClassName="">
                  Video Editing &amp; YouTube
                </NavLink>
              </li>
              <li>
                <NavLink to="/studio" activeClassName="">
                  Creative Studio Services
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Contact &amp; Timings</h3>
            <ul className="footer-contact-list">
              <li>
                <strong>Address:</strong> [Academy &amp; Studio Address]
              </li>
              <li>
                <strong>Phone / WhatsApp:</strong> [Phone Number]
              </li>
              <li>
                <strong>Email:</strong> [Email Address]
              </li>
              <li>
                <strong>Hours:</strong> Mon – Sat · 9:00 AM – 7:00 PM
              </li>
            </ul>
            {onOpenEnquiry && (
              <button
                type="button"
                className="btn-footer-enquire"
                onClick={() => onOpenEnquiry('Footer Enquiry')}
              >
                Enquire Now
              </button>
            )}
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© {CURRENT_YEAR} {SITE_BRAND.fullName}. All rights reserved.</p>
          <p>Computer Academy · Creative Studio</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
