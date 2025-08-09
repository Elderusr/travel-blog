import { FaTiktok, FaWhatsapp, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <div className="footer">
        <div className="top-sec">
          <h3 className="logo">TRAVEL</h3>
          <div className="getStarted">
            <p>Ready to get started?</p>
            <button className="getStarted-btn">Get Started</button>
          </div>
        </div>
        <div className="seperator"></div>
        <div className="bottom-sec">
          <div className="bottom-leftt">
            <h2>
              Subscribe to our <br /> newsletter
            </h2>
            <div className="email">
              <input type="text" placeholder="Email address" />
              <button className="email-btn">&#62;</button>
            </div>
          </div>
          <div className="bottom-right">
            <div className="column">
              <a href="#">Pages</a>
              <a href="#">Welcome</a>
              <a href="#">Corporate Solution</a>
              <a href="#">Leisure Travel</a>
            </div>
            <div className="column">
              <a href="#">Terms/Conditions</a>
              <a href="#">ATOL</a>
              <a href="#">ABTA</a>
              <a href="#">Destination Advice</a>
              <a href="#">COMPLAINT</a>
            </div>
            <div className="column">
              <a href="#">About us</a>
              <a href="#">Blog</a>
              <a href="#">Reach out</a>
              <a href="#">Make an Enquiry</a>
            </div>
            <div className="column">
              <a href="#">Help</a>
              <a href="#">FAQs</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
        <div className="socials">
          <div className="tik-tok">
            <FaTiktok size={16} color="#fff" />
          </div>
          <div className="whatsapp">
            <FaWhatsapp size={16} color="#fff" />
          </div>
          <div className="instagram">
            <FaInstagram size={16} color="#fff" />
          </div>
          <div className="linkedin">
            <FaLinkedin size={16} color="#fff" />
          </div>
        </div>
      </div>
  )
}

export default Footer
