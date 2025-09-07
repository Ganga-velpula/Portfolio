import React from "react";
import "./ContactPage.css";
import Footer from "./Footer";


const ContactPage = () => (
  <>
    <section id="contact" className="contact-page">
      <h2 className="contact-title">Get in Touch</h2>
      <p className="contact-subtitle">Feel free to reach out to us for any questions, collaborations, or inquiries. We're here to help and look forward to hearing from you!</p>

      <div className="contact-content">
        {/* Contact Info */}
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-label">Address:</span> 59/141-1 Nabilota, Kadapa
          </div>
          <div className="contact-item">
            <span className="contact-label">Email:</span> gangavelpula16@gmail.com
          </div>
          <div className="contact-item">
            <span className="contact-label">Call Us:</span> +91 6303797733
          </div>
          <div className="contact-item">
            <span className="contact-label">City:</span> Kadapa, Andhra Pradesh
          </div>
          <div className="contact-item">
            <span className="contact-label">Location:</span>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.34994011107!2d78.82171291462317!3d14.467354489894732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb3f02c7a41c29b%3A0xd78f4b05e19920df!2sKadapa%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1693912469095!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "10px", marginTop: "10px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="5" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
    <Footer />
  </>
);

export default ContactPage;
