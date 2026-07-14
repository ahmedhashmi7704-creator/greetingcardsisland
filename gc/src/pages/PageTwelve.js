import React, { useState } from "react";
import "../css/PageTwelve.css";
import { useContent } from "../context/ContentContext";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const { data } = useContent("page12");

  const defaultFaqs = [
    { q: "What can I create with Greetings Island's Invitation Maker and Card Maker?", a: "You can create invitations, greeting cards, event cards, RSVP pages, and custom designs for any celebration." },
    { q: "What is the Magic Photo feature?", a: "Magic Photo helps you enhance, edit, and style your images automatically for better-looking designs." },
    { q: "Is Greetings Island free to use? What do I get with Premium?", a: "Yes, basic features are free. Premium gives you access to exclusive templates, no watermark, and advanced designs." },
    { q: "Can I use personal photos, logos, or custom messages in my designs?", a: "Yes, you can upload and customize your own photos, logos, and messages easily." },
    { q: "What RSVP features does Greetings Island offer?", a: "You can track guests, manage responses, set deadlines, and send reminders." },
    { q: "How do I share or print my invitation or card?", a: "You can download, print, or share via link, email, or social media." },
    { q: "Does Greetings Island offer a mobile app?", a: "Yes, it is available on both Android and iOS platforms." },
    { q: "Which events are covered by Greetings Island?", a: "Birthday, wedding, graduation, baby shower, parties, and many more events." },
    { q: "What sizes are supported for cards and invitations?", a: "Multiple standard sizes are supported for both print and digital formats." },
  ];

  const d = data || { heading: "Frequently Asked", headingSpan: "Questions", faqs: defaultFaqs };
  const faqs = d.faqs || defaultFaqs;

  return (
    <section className="faq-section">
      <div className="faq-heading">
        <h1>{d.heading}<span> {d.headingSpan}</span></h1>
      </div>
      <div className="faq-container">
        {faqs.map((item, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
              <h3>{item.q}</h3>
              <span className="icon">{openIndex === index ? "−" : "+"}</span>
            </div>
            {openIndex === index && <div className="faq-answer"><p>{item.a}</p></div>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
