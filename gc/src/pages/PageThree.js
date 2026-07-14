import React from "react";
import "../css/PageThree.css";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

const DEFAULT_IMG_1 = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac";
const DEFAULT_IMG_2 = "https://images.unsplash.com/photo-1492684223066-81342ee5ff30";
const DEFAULT_IMG_3 = "https://images.unsplash.com/photo-1511578314322-379afb476865";

function PartyBanner() {
  const { data } = useContent("page3");
  const d = data || {
    heading: "Magic Invite",
    headingSpan: "Describe your event and style, and AI does the rest.",
    btnText: "Start Magic Invite",
  };

  return (
    <section className="party-wrapper">
      <div className="party-banner">
        <div className="party-images">
          <img src={getContentImageUrl(d.image1, DEFAULT_IMG_1)} alt="party" className="small-img img1" />
          <img src={getContentImageUrl(d.image2, DEFAULT_IMG_2)} alt="party" className="small-img img2" />
          <img src={getContentImageUrl(d.image3, DEFAULT_IMG_3)} alt="party" className="small-img img3" />
        </div>
        <div className="party-content">
          <h2>{d.heading}<span> {d.headingSpan}</span></h2>
          <button className="third-party-btn"><span className="star">★</span> {d.btnText}</button>
        </div>
      </div>
    </section>
  );
}

export default PartyBanner;
