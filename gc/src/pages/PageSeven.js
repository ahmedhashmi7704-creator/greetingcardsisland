import React, { useRef } from "react";
import "../css/PageSeven.css";
import { useContent } from "../context/ContentContext";
import { getContentImageUrl } from "../utils/contentImage";

function Testimonials() {
  const sliderRef = useRef(null);
  const { data } = useContent("page7");

  const defaultReviews = [
    { id: 1, name: "Sarah Johnson",  rating: "★★★★★", text: "Amazing design and super easy to customize. Perfect for our graduation event!", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
    { id: 2, name: "Michael Brown",  rating: "★★★★★", text: "The invitation templates look modern and professional. Loved the experience!", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e" },
    { id: 3, name: "Emma Wilson",    rating: "★★★★★", text: "Responsive, beautiful, and easy to use. My party invitations looked amazing.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80" },
    { id: 4, name: "David Miller",   rating: "★★★★★", text: "Fantastic UI design with smooth animations and clean layouts.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
  ];

  const d = data || { heading: "See how others celebrate with us", reviews: defaultReviews };
  const reviews = d.reviews || defaultReviews;

  const scrollLeft  = () => sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
  const scrollRight = () => sliderRef.current.scrollBy({ left:  320, behavior: "smooth" });

  // Repeat reviews 3× for a wide slider
  const displayReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section className="testimonial-section">
      <div className="testimonial-heading">
        <h1>{d.heading}</h1>
      </div>
      <div className="arrow-buttons">
        <button onClick={scrollLeft}  className="arrow-btn">←</button>
        <button onClick={scrollRight} className="arrow-btn">→</button>
      </div>
      <div className="testimonial-slider" ref={sliderRef}>
        {displayReviews.map((review, idx) => {
          const fallback = defaultReviews[idx % defaultReviews.length].image;
          return (
            <div className="testimonial-card" key={idx}>
              <div className="user-info">
                <img src={getContentImageUrl(review.image, fallback)} alt={review.name} />
                <div>
                  <h3>{review.name}</h3>
                  <span className="rating">{review.rating}</span>
                </div>
              </div>
              <p>{review.text}</p>
            </div>
          );
        })}
      </div>
      <div className="trustpilot-wrapper">
        <a href="https://www.trustpilot.com" target="_blank" rel="noopener noreferrer" className="trustpilot-btn">
          ★ See Greetings Island Reviews on Trustpilot
        </a>
      </div>
    </section>
  );
}

export default Testimonials;
