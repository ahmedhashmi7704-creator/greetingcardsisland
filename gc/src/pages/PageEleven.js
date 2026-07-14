import React from "react";
import "../css/PageEleven.css";
import graduationImg from "../assets/R6AC3315.avif";
import partyImg from "../assets/photo-1591243315780-978fd00ff9db.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function ReadSection() {
  const { data } = useContent("page11");
  const d = data || {
    heading: "Find inspiration for your next celebration",
    card1Tag: "🎓 Graduation", card1Time: "12 min read",
    card1Title: "How to plan the perfect graduation celebration",
    card1Text: "Learn step-by-step ideas to create a memorable graduation event with friends and family.",
    card2Tag: "🎉 Parties", card2Time: "10 min read",
    card2Title: "Top graduation party themes for 2026",
    card2Text: "Explore trending themes, decorations, and invitation styles for a modern graduation party.",
    btnText: "Get Inspired",
  };

  return (
    <section className="read-section">
      <div className="read-heading">
        <h1>{d.heading}</h1>
      </div>
      <div className="read-cards">
        <div className="read-card">
          <img src={getContentImageUrl(d.card1Image, graduationImg)} alt="graduation" className="card-img" />
          <div className="card-top">
            <span className="tag">{d.card1Tag}</span>
            <span className="time">{d.card1Time}</span>
          </div>
          <h3>{d.card1Title}</h3>
          <p>{d.card1Text}</p>
        </div>
        <div className="read-card">
          <img src={getContentImageUrl(d.card2Image, partyImg)} alt="party" className="card-img" />
          <div className="card-top">
            <span className="tag">{d.card2Tag}</span>
            <span className="time">{d.card2Time}</span>
          </div>
          <h3>{d.card2Title}</h3>
          <p>{d.card2Text}</p>
        </div>
      </div>
      <div className="btn-wrapper">
        <button className="inspire-btn">{d.btnText}</button>
      </div>
    </section>
  );
}

export default ReadSection;
