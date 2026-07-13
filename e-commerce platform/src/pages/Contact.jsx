import "./Contact.css";

function Contact() {
  return (
    <div className="contact">

      {/* Hero */}

      <section className="contact-hero">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you. Get in touch with us!
        </p>

      </section>

      {/* Contact Section */}

      <section className="contact-container">

        {/* Contact Info */}

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            📍 Chennai, Tamil Nadu, India
          </p>

          <p>
            📞 +91 9876543210
          </p>

          <p>
            📧 support@shopme.com
          </p>

          <p>
            🕒 Mon - Sat : 9:00 AM - 8:00 PM
          </p>

        </div>

        {/* Contact Form */}

        <div className="contact-form">

          <h2>Send Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;