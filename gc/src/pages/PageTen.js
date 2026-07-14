import React from "react";
import "../css/PageTen.css";
import { useContent } from "../context/ContentContext";

function OptionsSection() {
  const { data } = useContent("page10");
  const d = data || {
    heading: "Endless ways to spread the joy",
    subtext: "Design it once, share it everywhere!",
    options: [
      { title: "Download", desc: "Get a digital copy of your invitation by downloading it to your device." },
      { title: "Print",    desc: "Order prints with FREE shipping or download a high-quality PDF and print at home." },
      { title: "Share",    desc: "Spread the word on social media, by text message, or email to friends and family." },
      { title: "Manage",   desc: "Create an online event page to collect RSVPs and manage all the little details!" },
    ],
  };

  return (
    <section className="options-section">
      <div className="options-heading">
        <h1>{d.heading}</h1>
        <span>{d.subtext}</span>
      </div>
      <div className="options-container">
        {(d.options || []).map((item, index) => (
          <div className="option-card" key={index}>
            <div className="icon">★</div>
            <div className="text">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OptionsSection;
