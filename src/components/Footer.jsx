import "./Footer.css";
import { FaFacebookF, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h3>Artisan Finder</h3>
          <p>
            Find skilled, verified artisans near you.
            Quality work, trusted hands.
          </p>
          <div className="footer-socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="#">Browse Categories</a>
          <a href="#">Find Artisans</a>
          <a href="#">How It Works</a>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Become an Artisan</a>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Artisan Finder. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;