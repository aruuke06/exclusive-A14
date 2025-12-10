
import React from "react";
import "../assets/styles/about.css";
import image4 from "../assets/image/img1.svg"; 
import image5 from "../assets/image/img2.svg";  
import image6 from "../assets/image/img3.svg";  
import image7 from "../assets/image/img4.svg";  
import image8 from "../assets/image/img5.svg"
import image9 from "../assets/image/img6.svg"
import image10 from "../assets/image/img7.svg"
import image11 from "../assets/image/img8.svg"
import image12 from "../assets/image/img9.svg"
import image13 from "../assets/image/img10.svg"
import image14 from "../assets/image/img11.svg"


function About() {
  return (
    <header className="about">
      {/* Section for "Our Story" */}
      <div className="noy">
        <p>   <span className="span">Our Story</span> <br />
          Launched in 2015, Exclusive is South Asia’s
          <br /> premier online shopping marketplace with
          <br /> an active presence in Bangladesh. Supported
          <br /> by a wide range of tailored marketing, data, and
          <br /> service solutions, Exclusive has 10,500 sellers
          <br /> and 300 brands, and serves 3 million
          <br /> customers across the region. <br />
          <br />
          <br />
          Exclusive has more than 1 million products to offer,
          <br /> growing very fast. Exclusive offers a diverse
          <br /> assortment in categories ranging from consumer.
        </p>

        <img className="our" src={image4} alt="Our Story" />
      </div>

      {/* Section for Statistics */}
      <div className="com">
        <div className="ki">
          <img src={image5} alt="Sellers Active" />
          <h3>10.5k</h3>
          <p>Sellers active on our site</p>
        </div>

        <div className="ko">
          <img src={image6} alt="Monthly Product Sale" />
          <h3>33k</h3>
          <p>Monthly Product Sale</p>
        </div>

        <div className="ki">
          <img src={image7} alt="Customers Active" />
          <h3>45.5k</h3>
          <p>Customers active on our site</p>
        </div>

        <div className="ki">
          <img src={image5} alt="Annual Gross Sale" />
          <h3>25k</h3>
          <p>Annual gross sale on our site</p>
        </div>
      </div>

     <div class="team-section">

    <div class="team-card">
      <img src={image8} alt="" />
        <h3>Tom Cruise</h3>
        <p class="role">Founder & Chairman</p>

         <div class="social">
         <img  className="icon" src={image11}alt="" />
        </div>
    </div>

    <div class="team-card">
      <img src={image9} alt="" />
        <h3>Emma Watson</h3>
        <p class="role">Managing Director</p>

  <div class="social">
         <img  className="icon" src={image11}alt="" />
        </div>
    </div>

    <div class="team-card">
      <img src={image10} alt="" />
        <h3>Will Smith</h3>
        <p class="role">Product Designer</p>

        <div class="social">
         <img  className="icon" src={image11}alt="" />
        </div>
    </div>

</div>

<div class="features">

    <div class="feature-item">
<img className="feature-icon" src={image12} alt="" />     
   <h4>FREE AND FAST DELIVERY</h4>
        <p>Free delivery for all orders over $140</p>
    </div>

    <div class="feature-item">
<img className="feature-icon" src={image13} alt="" />     
        <h4>24/7 CUSTOMER SERVICE</h4>
        <p>Friendly 24/7 customer support</p>
    </div>

    <div class="feature-item">
 <img className="feature-icon" src={image14} alt="" />     

        <h4>MONEY BACK GUARANTEE</h4>
        <p>We return money within 30 days</p>
    </div>

</div>

    </header>
  );
}

export default About;
