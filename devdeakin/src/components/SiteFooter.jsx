import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export default function SiteFooter() {

  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Questions</a></li>
            <li><a href="#">Articles</a></li>
            <li><a href="#">Tutorials</a></li>
          </ul>
        </div>

        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Help</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4>Stay connected</h4>
          <div className="socials">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook"
              title="Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="X (Twitter)"
              title="X (Twitter)"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              title="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="brand">DEV@Deakin {year}</div>
        <nav className="policies">
          <a href="#">Privacy Policy</a><span>•</span>
          <a href="#">Terms</a><span>•</span>
          <a href="#">Code of Conduct</a>
        </nav>
      </div>
    </footer>
  );
}