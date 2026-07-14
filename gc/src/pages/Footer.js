import React from "react";
import "../css/Footer.css";
import logo from "../assets/logo.png";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function FooterSection() {
  const { data } = useContent("footer");
  const d = data || {
    topHeading: "Make every occasion count",
    topSubtext: "Stay ahead with exclusive tips and inspiration for your next celebration",
    rating: "4.8",
    reviewCount: "2K+ reviews",
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <h1>{d.topHeading}</h1>
        <p>{d.topSubtext}</p>
        <div className="subscribe-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
        <div className="trustpilot-box">
          <span className="excellent">Excellent</span>
          <span className="rating">{d.rating}</span>
          <div className="stars">★★★★★</div>
          <span className="reviews">Based on <b>{d.reviewCount}</b></span>
          <span className="trustpilot">★ Trustpilot</span>
        </div>
      </div>

      <div className="footer-links">
        <div className="footer-column">
          <h3>Create</h3>
          <a href="/">Invitations</a><a href="/">Cards</a><a href="/">RSVP</a>
          <a href="/">AI invites</a><a href="/">AI cards</a>
        </div>
        <div className="footer-column">
          <h3>Wedding</h3>
          <a href="/">Wedding invites</a><a href="/">Save the date</a>
          <a href="/">Engagement party</a><a href="/">Bridal shower</a>
          <a href="/">RSVP cards</a><a href="/">Bachelorette Party</a>
        </div>
        <div className="footer-column">
          <h3>Birthday</h3>
          <a href="/">Birthday invites</a><a href="/">Birthday cards</a>
          <a href="/">Milestone</a><a href="/">1st Birthday</a>
          <a href="/">Kids</a><a href="/">Surprise</a>
        </div>
        <div className="footer-column">
          <h3>Baby & Kids</h3>
          <a href="/">Baby shower</a><a href="/">Gender Reveal</a>
          <a href="/">Baptism & Christening</a><a href="/">Baby sprinkle</a>
          <a href="/">Birth announcements</a><a href="/">Communion</a>
        </div>
        <div className="footer-column">
          <h3>Party</h3>
          <a href="/">Housewarming</a><a href="/">Graduation Party</a>
          <a href="/">Dinner Party</a><a href="/">Anniversary</a>
          <a href="/">Retirement & Farewell</a><a href="/">Professional Events</a>
        </div>
        <div className="footer-column">
          <h3>Greeting cards</h3>
          <a href="/">Birthday cards</a><a href="/">Thank you</a>
          <a href="/">Anniversary</a><a href="/">Holidays</a>
          <a href="/">Get well</a><a href="/">New baby</a>
        </div>
        <div className="footer-column">
          <h3>Company</h3>
          <a href="/">About us</a><a href="/">Blog</a><a href="/">App</a>
          <h3 className="support-title">Support</h3>
          <a href="/">Contact us</a><a href="/">Help</a><a href="/">Premium membership</a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-logo"><img src={getContentImageUrl(d.logoImage, logo)} alt="Logo" /></div>
        <div className="footer-right">
          <span>English ▼</span>
          <div className="store-buttons">
            <button>App Store</button>
            <button>Google Play</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
