import React from "react";
import "../css/PageNine.css";
import rsvpImage from "../assets/online-rsvp-highlight.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function RSVPSection() {
  const { data } = useContent("page9");
  const d = data || {
    heading: "Turn any invitation into an online",
    headingSpan: "RSVP",
    btnText: "Browse Collections",
    features: [
      "Add maps, gift registries, and extras to your RSVP",
      "Set RSVP rules like deadlines, guest limits, and more",
      "Share it seamlessly with a link or QR code",
      "Guests RSVP in one click",
      "Communicate easily with your guests",
      "Track responses in real time and get email notifications",
    ],
  };

  return (
    <section className="rsvp-section">
      <div className="rsvp-left">
        <h1>{d.heading} <span>{d.headingSpan}</span></h1>
        <div className="features-list">
          {(d.features || []).map((item, index) => (
            <div className="feature-line" key={index}>
              <span className="feature-icon">★</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
        <button className="browse-btn">{d.btnText}</button>
      </div>
      <div className="rsvp-right">
        <img src={getContentImageUrl(d.rsvpImage, rsvpImage)} alt="RSVP" className="rsvp-image" />
      </div>
    </section>
  );
}

export default RSVPSection;
