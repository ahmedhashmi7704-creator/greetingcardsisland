import React from "react";
import "../css/PageFive.css";
import Lone from "../assets/BG2 (1).avif";
import Ltwo from "../assets/BG2 (2).avif";
import BG from "../assets/BGG.png";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function StepsSection() {
  const { data } = useContent("page5");
  const d = data || {
    heading: "Say",
    headingSpan: '"I do"',
    headingEnd: "to happily ever after",
    btn1: "Wedding Invites",
    btn2: "Engagement Party",
    btn3: "Save the Date",
  };

  return (
    <section className="steps-section">
      <div className="steps-left">
        <h1>{d.heading} <span>{d.headingSpan}</span> {d.headingEnd}</h1>
        <button className="step-btn"><span className="step-number">★</span> {d.btn1}</button>
        <button className="step-btn"><span className="step-number">★</span> {d.btn2}</button>
        <button className="step-btn"><span className="step-number">★</span> {d.btn3}</button>
      </div>
      <div className="steps-right">
        <img src={getContentImageUrl(d.bgImage, BG)} alt="background" className="bg-image" />
        <img src={getContentImageUrl(d.topImage, Lone)} alt="top" className="top-image" />
        <img src={getContentImageUrl(d.bottomImage, Ltwo)} alt="bottom" className="bottom-image" />
      </div>
    </section>
  );
}

export default StepsSection;
