import React from "react";
import "../css/PageOne.css";
import bg from "../assets/trending_bg_cocktail_ blue.png";
import fb from "../assets/graduation-bash-54765.gif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function HeroSection() {
  const { data } = useContent("page1");
  const d = data || {
    heading: "Ready to",
    headingHighlight: "celebrate?",
    subtext: "Life's a party, and it all starts with the perfect invite or card.",
  };

  return (
    <section className="hero">
      <div className="hero-left">
        <h1>{d.heading} <span>{d.headingHighlight}</span></h1>
        <p>{d.subtext}</p>
      </div>
      <div className="hero-right">
        <img src={getContentImageUrl(d.bgImage, bg)} alt="background" className="bg-image" />
        <img src={getContentImageUrl(d.frontImage, fb)} alt="front" className="front-image" />
      </div>
    </section>
  );
}

export default HeroSection;
