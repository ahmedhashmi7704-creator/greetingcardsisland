import React from "react";
import "../css/PageTwo.css";
import leftImage from "../assets/the-tassel-turn-55115.avif";
import rightImage from "../assets/pool-vibes-55402.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function GallerySection() {
  const { data } = useContent("page2");
  const d = data || {
    heading: "Explore what's",
    headingHighlight: "trending",
    leftBtnText: "Graduation Party",
    rightBtnText: "Pool Party",
  };

  return (
    <section className="gallery-section">
      <div className="gallery-heading">
        <h1>{d.heading} <span>{d.headingHighlight}</span></h1>
      </div>
      <div className="gallery-container">
        <div className="left-card">
          <div className="left-bg"></div>
          <img src={getContentImageUrl(d.leftImage, leftImage)} alt="left" className="left-image" />
          <button className="left-party-btn"><span className="star">★</span> {d.leftBtnText}</button>
        </div>
        <div className="right-card">
          <div className="right-bg"></div>
          <img src={getContentImageUrl(d.rightImage, rightImage)} alt="right" className="right-image" />
          <button className="party-btn"><span className="star">★</span> {d.rightBtnText}</button>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
