import React from "react";
import "../css/PageEight.css";
import pic1 from "../assets/spritz-and-sunshine-(copy)-55351.avif";
import pic2 from "../assets/brilliant-sky-(copy)-53810.avif";
import pic3 from "../assets/mediterranean-picnic-41604.avif";
import pic4 from "../assets/checkered-frame-54928.avif";
import pic5 from "../assets/mid-century-pool-50059.avif";
import pic6 from "../assets/blooming-bouquet-49982.avif";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

const DEFAULT_PICS = [pic1, pic2, pic3, pic4, pic5, pic6];

function FeaturesSection() {
  const { data } = useContent("page8");
  const d = data || {
    heading: "More reasons",
    headingSpan: "to celebrate",
    buttons: ["Birthday Party","Graduation","Pool Party","Wedding Event","Baby Shower","Music Festival"],
  };

  const images = [1,2,3,4,5,6].map(n => getContentImageUrl(d[`image${n}`], DEFAULT_PICS[n - 1]));
  const displayImages = [...images, images[0]];

  return (
    <section className="features-wrapper">
      <div className="features-container">
        <div className="mini-images">
          {displayImages.map((src,i) => <img src={src} alt="" key={i} />)}
        </div>
        <div className="features-heading">
          <h1>{d.heading} <span>{d.headingSpan}</span></h1>
        </div>
        <div className="features-buttons">
          {(d.buttons || []).map((btn, index) => (
            <button className="feature-btn" key={index}>★ {btn}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
