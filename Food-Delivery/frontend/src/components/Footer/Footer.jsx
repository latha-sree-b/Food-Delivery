import React from "react";
import "./Footer.css";
import { assets } from "../../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          {/* <img src={assets.logo} alt="" /> */}
          <h1 className="header1">Urbanfeast</h1>
          <p>
            Wake up Ur Taste Buds with Urbanfeast- Your Ultimate Destination for Fresh and Flavorful Produce! We are committed to providing you with the freshest and most delicious fruits and vegetables, sourced directly from local farms. Our mission is to bring the vibrant flavors of nature to your table, ensuring that every bite is a burst of freshness and nutrition. Whether you're looking for crisp greens, juicy berries, or vibrant root vegetables, Urbanfeast has you covered. Join us in our journey to promote healthy eating and support local farmers while enjoying the best that nature has to offer! 
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>Get in touch</h2>
          <ul>
            <li>+91-308-4900522</li>
            <li>contact@urbanfeast.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2026 @ Urbanfeast.com - All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
