import React from "react";
import "../css/PremiumPage.css";
import { useContent } from "../context/ContentContext";

export default function PremiumPage() {
  const { data } = useContent("premium");
  const d = data || {
    heading: "🌟 Greeting Card Island Premium",
    subtitle: "Unlock exclusive features and create beautiful greeting cards without limits.",
    price: "$9.99 / Month",
    priceNote: "Cancel anytime.",
    btnText: "Upgrade Now 🚀",
    features: [
      { icon: "🎨", title: "Premium Templates", desc: "Access hundreds of exclusive card designs." },
      { icon: "📥", title: "HD Downloads",      desc: "Download cards in high-quality resolution." },
      { icon: "🚫", title: "No Watermark",      desc: "Create professional cards without branding." },
      { icon: "☁️", title: "Cloud Storage",     desc: "Save and manage unlimited greeting cards." },
    ],
  };

  return (
    <div className="premium-container">
      <div className="premium-card">
        <h1>{d.heading}</h1>
        <p className="subtitle">{d.subtitle}</p>
        <div className="features">
          {(d.features || []).map((f, i) => (
            <div className="feature" key={i}>
              <h3>{f.icon} {f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="pricing">
          <h2>{d.price}</h2>
          <p>{d.priceNote}</p>
        </div>
        <button className="premium-btn">{d.btnText}</button>
      </div>
    </div>
  );
}
