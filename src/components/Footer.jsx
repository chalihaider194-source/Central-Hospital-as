import React from "react";
import "../css/Footer.css";
import { Phone, Mail } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="f_w">
      <div className="f_s">
        <div className="footer">
          <img src="/logo.png" alt="Central Hospital Logo" />
          <h4>Thank you for choosing Central Hospital</h4>
          <p>Gujranwala as your trusted healthcare partner.</p>
        </div>

        <div className="footer">
          <h3>Address</h3>

          <ul className="footer_li">
            <li>Kangniwala, Main GT Road</li>
            <li>Gujranwala, Pakistan</li>

            <li>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="facebook_icon"
              >
                <FaFacebookF />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer">
          <h3>Contact</h3>

          <div className="footer_li_main">
            <div className="footer_icon">
              <Phone size={20} />
              <span>UAN +92 337 3302151</span>
            </div>

            <div className="footer_icon">
              <Phone size={20} />
              <span>Landline +92-55-4277072-74</span>
            </div>

            <div className="footer_icon">
              <Mail size={20} />
              <span>hr@centralhospitalgrw.com</span>
            </div>
          </div>
        </div>
      </div>

      <hr />

      <div className="end_footer">
        <p>Copyright © 2024 Central Hospital Gujranwala</p>

        <ul className="f_list">
          <li>Privacy Policy</li>
          <li>Terms & Services</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;