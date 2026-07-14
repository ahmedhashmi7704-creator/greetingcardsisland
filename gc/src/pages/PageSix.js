import React from "react";
import "../css/PageSix.css";
import BGg from "../assets/download (7).png";
import leftBGg from "../assets/two-hearts-(copy)-53941.avif";
import rightBGg from "../assets/sweet-woodlands-53680.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function SectionSix() {
  const { data } = useContent("page6");
  const d = data || {
    heading: "Welcome tiny",
    headingSpan: "treasures",
    btn1: "Baby Shower",
    btn2: "Gender Reveal",
    btn3: "Baptism",
  };

  return (
    <section className="event-section">
      <div className="Six-event-left">
        <img src={getContentImageUrl(d.bgImage, BGg)} alt="background" className="bg-main" />
        <img src={getContentImageUrl(d.leftImage, leftBGg)} alt="top" className="top-img" />
        <img src={getContentImageUrl(d.rightImage, rightBGg)} alt="bottom" className="bottom-img" />
      </div>
      <div className="event-right">
        <h1>{d.heading}<span> {d.headingSpan}</span></h1>
        <div className="btn-group">
          <button className="step-btn"><span className="step-number">★</span> {d.btn1}</button>
          <button className="step-btn"><span className="step-number">★</span> {d.btn2}</button>
          <button className="step-btn"><span className="step-number">★</span> {d.btn3}</button>
        </div>
      </div>
    </section>
  );
}

export default SectionSix;
