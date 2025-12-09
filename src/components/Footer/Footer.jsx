import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./Footer.css"
import image1 from "../../assets/image/im1.svg"
import image3 from "../../assets/image/im3.svg"
import image2 from "../../assets/image/im2.svg"



function Footer() {
  return (
    <footer className="footer">
      <div className="footer-box">
        <h3>Exclusive</h3>
        <p>Subscribe</p>
        <p>Get 10% off your first order</p>
        <div className="email-box">
          <input type="text" placeholder="Enter your email" />
          <button>→</button>
        </div>
      </div>

      <div className="footer-box">
        <h3>Support</h3>
        <p>
          111 Bijoy sarani, Dhaka,<br /> DH 1515, Bangladesh.
        </p>
        <a href="mailto:exclusive@gmail.com">exclusive@gmail.com</a>
        <a href="tel:+8801588888999">+88015-88888-9999</a>
      </div>

      <div className="footer-box">
        <h3>Account</h3>
        <a href="#">My Account</a>
        <a href="#">Login / Register</a>
        <a href="#">Cart</a>
        <a href="#">Wishlist</a>
        <a href="#">Shop</a>
      </div>

      <div className="footer-box">
        <h3>Quick Link</h3>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms Of Use</a>
        <a href="#">FAQ</a>
        <a href="#">Contact</a>
      </div>

      <div className="footer-box">
        <h3>Download App</h3>
        <p>Save $3 with App New User Only</p>

        {/* <div className="">
          <img className='qr' src= {image2} alt="" />
        </div> */}

        <div className="apps">
<img src={image1} alt="" />
        <img src={image3} alt="" />
        </div>

        <div className="social">
          <a href="#">🌐</a>
          <a href="#">🐦</a>
          <a href="#">📸</a>
          <a href="#">💼</a>
        </div>
      </div>

      
        <div className="">
          <img className='qr' src= {image2} alt="" />
        </div>

    </footer>
  )
}

export default Footer