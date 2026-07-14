import React from "react";
import "../css/PageFour.css";
import BGG from "../assets/BGG.png";
import leftBGG from "../assets/color-wash-55183.avif";
import rightBGG from "../assets/slice-of-fun-55186.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function EventSection() {
  const { data } = useContent("page4");
  const d = data || {
    heading: "Make a wish and",
    headingSpan: "celebrate with style",
    btn1: "Birthday Invites",
    btn2: "Birthday Cards",
  };

  return (
    <section className="event-section">
      <div className="event-left">
        <img src={getContentImageUrl(d.bgImage, BGG)} alt="background" className="bg-main" />
        <img src={getContentImageUrl(d.leftImage, leftBGG)} alt="top" className="top-img" />
        <img src={getContentImageUrl(d.rightImage, rightBGG)} alt="bottom" className="bottom-img" />
      </div>
      <div className="event-right">
        <h1>{d.heading}<span> {d.headingSpan}</span></h1>
        <div className="btn-group">
          <button className="fourth-party-btn"><span className="star">★</span> {d.btn1}</button>
          <button className="fourth-party-btn"><span className="star">★</span> {d.btn2}</button>
        </div>
      </div>
    </section>
  );
}

export default EventSection;
