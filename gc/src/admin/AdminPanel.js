import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useContent } from "../context/ContentContext";

const API = "http://localhost:5000";

// ─── helpers ─────────────────────────────────────────────────────────────────
function Field({ label, value, onChange, textarea }) {
  const style = {
    display: "block", width: "100%", padding: "8px 12px",
    border: "1px solid #d1d5db", borderRadius: "6px",
    fontSize: "14px", marginTop: "4px", boxSizing: "border-box",
  };
  return (
    <div style={{ marginBottom: "14px" }}>
      <label style={{ fontWeight: 600, fontSize: "13px", color: "#374151" }}>{label}</label>
      {textarea
        ? <textarea rows={3} value={value} onChange={e => onChange(e.target.value)} style={style} />
        : <input   type="text" value={value} onChange={e => onChange(e.target.value)} style={style} />}
    </div>
  );
}

function SaveBtn({ onClick, saved }) {
  return (
    <button onClick={onClick} style={{
      background: saved ? "#0b41f3" : "#3b82f6", color: "#fff",
      border: "none", padding: "10px 24px", borderRadius: "8px",
      cursor: "pointer", fontWeight: 600, fontSize: "14px",
    }}>
      {saved ? " Saved" : "Save "}
    </button>
  );
}

// Reusable SVG-only image upload field for page editors. `value` is the
// stored filename (or empty/undefined to use the page's original bundled
// asset); `onChange(filename)` is called with the new filename after a
// successful upload, or "" if the admin removes the override.
function ImageField({ label, value, onChange, fallbackPreview }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    setError("");
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (ext !== "svg" || file.type !== "image/svg+xml") {
      setError("Only SVG files allowed");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const res  = await fetch(`${API}/api/upload`, { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) onChange(data.filename);
      else setError(data.message || "Upload failed");
    } catch {
      setError("Upload error");
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const previewSrc = value ? `${API}/uploads/${value}` : fallbackPreview;

  return (
    <div style={{ marginBottom: "14px" }}>
      <label style={{ fontWeight: 600, fontSize: "13px", color: "#374151", display: "block", marginBottom: "4px" }}>{label} (SVG only)</label>
      {previewSrc && (
        <img src={previewSrc} alt={label} style={{ width: "100%", maxWidth: "220px", maxHeight: "120px", objectFit: "contain", display: "block", marginBottom: "8px", border: "1px solid #e2e8f0", borderRadius: "6px", background: "#f8fafc", padding: "6px" }} />
      )}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <input ref={inputRef} type="file" accept=".svg,image/svg+xml" onChange={e => handleFile(e.target.files[0])} disabled={uploading} style={{ fontSize: "13px" }} />
        {value && (
          <button type="button" onClick={() => onChange("")} style={{ background: "#f1f5f9", color: "#475569", border: "1px solid #e2e8f0", padding: "4px 10px", borderRadius: "5px", cursor: "pointer", fontSize: "12px" }}>
            Reset to default
          </button>
        )}
      </div>
      {uploading && <div style={{ fontSize: "12px", color: "#3b82f6", marginTop: "4px" }}>Uploading…</div>}
      {error && <div style={{ fontSize: "12px", color: "#dc2626", marginTop: "4px" }}>{error}</div>}
    </div>
  );
}

// ─── per-page editors ─────────────────────────────────────────────────────────
function PageOneEditor() {
  const { data, saveContent } = useContent("page1");
  const [d, setD] = useState(data || { heading: "Ready to", headingHighlight: "celebrate?", subtext: "Life's a party, and it all starts with the perfect invite or card." });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page1", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"           value={d.heading}           onChange={f("heading")} />
      <Field label="Heading Highlight" value={d.headingHighlight}  onChange={f("headingHighlight")} />
      <Field label="Subtext"           value={d.subtext}           onChange={f("subtext")} textarea />
      <ImageField label="Background Image" value={d.bgImage}    onChange={f("bgImage")} />
      <ImageField label="Front Image"      value={d.frontImage} onChange={f("frontImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageTwoEditor() {
  const { data, saveContent } = useContent("page2");
  const [d, setD] = useState(data || { heading: "Explore what's", headingHighlight: "trending", leftBtnText: "Graduation Party", rightBtnText: "Pool Party" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page2", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"            value={d.heading}           onChange={f("heading")} />
      <Field label="Heading Highlight"  value={d.headingHighlight}  onChange={f("headingHighlight")} />
      <Field label="Left Button Text"   value={d.leftBtnText}       onChange={f("leftBtnText")} />
      <Field label="Right Button Text"  value={d.rightBtnText}      onChange={f("rightBtnText")} />
      <ImageField label="Left Image"  value={d.leftImage}  onChange={f("leftImage")} />
      <ImageField label="Right Image" value={d.rightImage} onChange={f("rightImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageThreeEditor() {
  const { data, saveContent } = useContent("page3");
  const [d, setD] = useState(data || { heading: "Magic Invite", headingSpan: "Describe your event and style, and AI does the rest.", btnText: "Start Magic Invite" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page3", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"      value={d.heading}     onChange={f("heading")} />
      <Field label="Subtitle"     value={d.headingSpan} onChange={f("headingSpan")} textarea />
      <Field label="Button Text"  value={d.btnText}     onChange={f("btnText")} />
      <ImageField label="Image 1" value={d.image1} onChange={f("image1")} />
      <ImageField label="Image 2" value={d.image2} onChange={f("image2")} />
      <ImageField label="Image 3" value={d.image3} onChange={f("image3")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageFourEditor() {
  const { data, saveContent } = useContent("page4");
  const [d, setD] = useState(data || { heading: "Make a wish and", headingSpan: "celebrate with style", btn1: "Birthday Invites", btn2: "Birthday Cards" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page4", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"          value={d.heading}     onChange={f("heading")} />
      <Field label="Heading Highlight" value={d.headingSpan} onChange={f("headingSpan")} />
      <Field label="Button 1"         value={d.btn1}        onChange={f("btn1")} />
      <Field label="Button 2"         value={d.btn2}        onChange={f("btn2")} />
      <ImageField label="Background Image" value={d.bgImage}    onChange={f("bgImage")} />
      <ImageField label="Top Image"        value={d.leftImage}  onChange={f("leftImage")} />
      <ImageField label="Bottom Image"     value={d.rightImage} onChange={f("rightImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageFiveEditor() {
  const { data, saveContent } = useContent("page5");
  const [d, setD] = useState(data || { heading: "Say", headingSpan: '"I do"', headingEnd: "to happily ever after", btn1: "Wedding Invites", btn2: "Engagement Party", btn3: "Save the Date" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page5", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"          value={d.heading}    onChange={f("heading")} />
      <Field label="Highlight Span"   value={d.headingSpan} onChange={f("headingSpan")} />
      <Field label="Heading End"      value={d.headingEnd} onChange={f("headingEnd")} />
      <Field label="Button 1"         value={d.btn1}       onChange={f("btn1")} />
      <Field label="Button 2"         value={d.btn2}       onChange={f("btn2")} />
      <Field label="Button 3"         value={d.btn3}       onChange={f("btn3")} />
      <ImageField label="Background Image" value={d.bgImage}    onChange={f("bgImage")} />
      <ImageField label="Top Image"        value={d.topImage}   onChange={f("topImage")} />
      <ImageField label="Bottom Image"     value={d.bottomImage} onChange={f("bottomImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageSixEditor() {
  const { data, saveContent } = useContent("page6");
  const [d, setD] = useState(data || { heading: "Welcome tiny", headingSpan: "treasures", btn1: "Baby Shower", btn2: "Gender Reveal", btn3: "Baptism" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page6", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Heading"        value={d.heading}    onChange={f("heading")} />
      <Field label="Heading Span"   value={d.headingSpan} onChange={f("headingSpan")} />
      <Field label="Button 1"       value={d.btn1}       onChange={f("btn1")} />
      <Field label="Button 2"       value={d.btn2}       onChange={f("btn2")} />
      <Field label="Button 3"       value={d.btn3}       onChange={f("btn3")} />
      <ImageField label="Background Image" value={d.bgImage}    onChange={f("bgImage")} />
      <ImageField label="Top Image"        value={d.leftImage}  onChange={f("leftImage")} />
      <ImageField label="Bottom Image"     value={d.rightImage} onChange={f("rightImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageSevenEditor() {
  const { data, saveContent } = useContent("page7");
  const defaultReviews = [
    { name: "Sarah Johnson",  rating: "★★★★★", text: "Amazing design and super easy to customize. Perfect for our graduation event!" },
    { name: "Michael Brown",  rating: "★★★★★", text: "The invitation templates look modern and professional. Loved the experience!" },
    { name: "Emma Wilson",    rating: "★★★★★", text: "Responsive, beautiful, and easy to use. My party invitations looked amazing." },
    { name: "David Miller",   rating: "★★★★★", text: "Fantastic UI design with smooth animations and clean layouts." },
  ];
  const [d, setD] = useState(data || { heading: "See how others celebrate with us", reviews: defaultReviews });
  const [saved, setSaved] = useState(false);
  const save = async () => { await saveContent("page7", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const updateReview = (idx, key, val) => {
    const reviews = [...(d.reviews || defaultReviews)];
    reviews[idx] = { ...reviews[idx], [key]: val };
    setD(prev => ({ ...prev, reviews }));
  };
  const addReview    = () => setD(prev => ({ ...prev, reviews: [...(prev.reviews || []), { name: "", rating: "★★★★★", text: "" }] }));
  const removeReview = (idx) => setD(prev => ({ ...prev, reviews: prev.reviews.filter((_, i) => i !== idx) }));

  return (
    <div>
      <Field label="Section Heading" value={d.heading} onChange={v => setD(p => ({ ...p, heading: v }))} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Reviews</div>
      {(d.reviews || defaultReviews).map((r, i) => (
        <div key={i} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "12px", marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <b style={{ fontSize: "13px", color: "#6b7280" }}>Review #{i + 1}</b>
            <button onClick={() => removeReview(i)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "3px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}>Remove</button>
          </div>
          <Field label="Name"   value={r.name}   onChange={v => updateReview(i, "name",   v)} />
          <Field label="Rating" value={r.rating} onChange={v => updateReview(i, "rating", v)} />
          <Field label="Text"   value={r.text}   onChange={v => updateReview(i, "text",   v)} textarea />
          <ImageField label="Avatar" value={r.image} onChange={v => updateReview(i, "image", v)} />
        </div>
      ))}
      <button onClick={addReview} style={{ background: "#6366f1", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "16px", fontSize: "13px" }}>+ Add Review</button>
      <br />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageEightEditor() {
  const { data, saveContent } = useContent("page8");
  const [d, setD] = useState(data || { heading: "More reasons", headingSpan: "to celebrate", buttons: ["Birthday Party","Graduation","Pool Party","Wedding Event","Baby Shower","Music Festival"] });
  const [saved, setSaved] = useState(false);
  const save = async () => { await saveContent("page8", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const updateBtn = (i, v) => { const b = [...d.buttons]; b[i] = v; setD(p => ({ ...p, buttons: b })); };
  const addBtn    = () => setD(p => ({ ...p, buttons: [...p.buttons, "New Button"] }));
  const removeBtn = (i) => setD(p => ({ ...p, buttons: p.buttons.filter((_, j) => j !== i) }));

  return (
    <div>
      <Field label="Heading"      value={d.heading}    onChange={v => setD(p => ({ ...p, heading: v }))} />
      <Field label="Heading Span" value={d.headingSpan} onChange={v => setD(p => ({ ...p, headingSpan: v }))} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Category Buttons</div>
      {(d.buttons || []).map((btn, i) => (
        <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
          <input value={btn} onChange={e => updateBtn(i, e.target.value)} style={{ flex: 1, padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: "6px", fontSize: "14px" }} />
          <button onClick={() => removeBtn(i)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "8px 14px", borderRadius: "6px", cursor: "pointer" }}>✕</button>
        </div>
      ))}
      <button onClick={addBtn} style={{ background: "#6366f1", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "16px", fontSize: "13px" }}>+ Add Button</button>
      <br />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Carousel Images</div>
      {[1,2,3,4,5,6].map(n => (
        <ImageField key={n} label={`Image ${n}`} value={d[`image${n}`]} onChange={v => setD(p => ({ ...p, [`image${n}`]: v }))} />
      ))}
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageNineEditor() {
  const { data, saveContent } = useContent("page9");
  const defaultFeatures = [
    "Add maps, gift registries, and extras to your RSVP",
    "Set RSVP rules like deadlines, guest limits, and more",
    "Share it seamlessly with a link or QR code",
    "Guests RSVP in one click",
    "Communicate easily with your guests",
    "Track responses in real time and get email notifications",
  ];
  const [d, setD] = useState(data || { heading: "Turn any invitation into an online", headingSpan: "RSVP", btnText: "Browse Collections", features: defaultFeatures });
  const [saved, setSaved] = useState(false);
  const save = async () => { await saveContent("page9", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const updateFeat = (i, v) => { const f = [...(d.features || [])]; f[i] = v; setD(p => ({ ...p, features: f })); };
  const addFeat    = () => setD(p => ({ ...p, features: [...(p.features || []), "New feature"] }));
  const removeFeat = (i) => setD(p => ({ ...p, features: p.features.filter((_, j) => j !== i) }));

  return (
    <div>
      <Field label="Heading"      value={d.heading}    onChange={v => setD(p => ({ ...p, heading: v }))} />
      <Field label="Heading Span" value={d.headingSpan} onChange={v => setD(p => ({ ...p, headingSpan: v }))} />
      <Field label="Button Text"  value={d.btnText}    onChange={v => setD(p => ({ ...p, btnText: v }))} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Feature List</div>
      {(d.features || []).map((feat, i) => (
        <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
          <input value={feat} onChange={e => updateFeat(i, e.target.value)} style={{ flex: 1, padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: "6px", fontSize: "14px" }} />
          <button onClick={() => removeFeat(i)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "8px 14px", borderRadius: "6px", cursor: "pointer" }}>✕</button>
        </div>
      ))}
      <button onClick={addFeat} style={{ background: "#6366f1", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "16px", fontSize: "13px" }}>+ Add Feature</button>
      <br />
      <ImageField label="RSVP Image" value={d.rsvpImage} onChange={v => setD(p => ({ ...p, rsvpImage: v }))} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageTenEditor() {
  const { data, saveContent } = useContent("page10");
  const defaultOptions = [
    { title: "Download", desc: "Get a digital copy of your invitation by downloading it to your device." },
    { title: "Print",    desc: "Order prints with FREE shipping or download a high-quality PDF and print at home." },
    { title: "Share",    desc: "Spread the word on social media, by text message, or email to friends and family." },
    { title: "Manage",   desc: "Create an online event page to collect RSVPs and manage all the little details!" },
  ];
  const [d, setD] = useState(data || { heading: "Endless ways to spread the joy", subtext: "Design it once, share it everywhere!", options: defaultOptions });
  const [saved, setSaved] = useState(false);
  const save = async () => { await saveContent("page10", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const updateOpt = (i, k, v) => { const opts = [...(d.options || [])]; opts[i] = { ...opts[i], [k]: v }; setD(p => ({ ...p, options: opts })); };

  return (
    <div>
      <Field label="Heading" value={d.heading} onChange={v => setD(p => ({ ...p, heading: v }))} />
      <Field label="Subtext" value={d.subtext} onChange={v => setD(p => ({ ...p, subtext: v }))} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Options</div>
      {(d.options || []).map((opt, i) => (
        <div key={i} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "12px", marginBottom: "12px" }}>
          <b style={{ fontSize: "13px", color: "#6b7280" }}>Option {i + 1}</b>
          <Field label="Title"       value={opt.title} onChange={v => updateOpt(i, "title", v)} />
          <Field label="Description" value={opt.desc}  onChange={v => updateOpt(i, "desc",  v)} textarea />
        </div>
      ))}
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageElevenEditor() {
  const { data, saveContent } = useContent("page11");
  const [d, setD] = useState(data || {
    heading: "Find inspiration for your next celebration",
    card1Tag: "🎓 Graduation", card1Time: "12 min read",
    card1Title: "How to plan the perfect graduation celebration",
    card1Text: "Learn step-by-step ideas to create a memorable graduation event with friends and family.",
    card2Tag: "🎉 Parties", card2Time: "10 min read",
    card2Title: "Top graduation party themes for 2026",
    card2Text: "Explore trending themes, decorations, and invitation styles for a modern graduation party.",
    btnText: "Get Inspired",
  });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("page11", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Section Heading" value={d.heading} onChange={f("heading")} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Card 1</div>
      <Field label="Tag"   value={d.card1Tag}   onChange={f("card1Tag")} />
      <Field label="Read Time" value={d.card1Time} onChange={f("card1Time")} />
      <Field label="Title" value={d.card1Title} onChange={f("card1Title")} />
      <Field label="Text"  value={d.card1Text}  onChange={f("card1Text")} textarea />
      <ImageField label="Card 1 Image" value={d.card1Image} onChange={f("card1Image")} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Card 2</div>
      <Field label="Tag"   value={d.card2Tag}   onChange={f("card2Tag")} />
      <Field label="Read Time" value={d.card2Time} onChange={f("card2Time")} />
      <Field label="Title" value={d.card2Title} onChange={f("card2Title")} />
      <Field label="Text"  value={d.card2Text}  onChange={f("card2Text")} textarea />
      <ImageField label="Card 2 Image" value={d.card2Image} onChange={f("card2Image")} />
      <Field label="Button Text" value={d.btnText} onChange={f("btnText")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PageTwelveEditor() {
  const { data, saveContent } = useContent("page12");
  const defaultFaqs = [
    { q: "What can I create with Greetings Island?", a: "You can create invitations, greeting cards, event cards, RSVP pages, and custom designs for any celebration." },
    { q: "Is Greetings Island free to use?", a: "Yes, basic features are free. Premium gives you access to exclusive templates and advanced designs." },
  ];
  const [d, setD] = useState(data || { heading: "Frequently Asked", headingSpan: "Questions", faqs: defaultFaqs });
  const [saved, setSaved] = useState(false);
  const save = async () => { await saveContent("page12", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const updateFaq  = (i, k, v) => { const faqs = [...(d.faqs || [])]; faqs[i] = { ...faqs[i], [k]: v }; setD(p => ({ ...p, faqs })); };
  const addFaq     = () => setD(p => ({ ...p, faqs: [...(p.faqs || []), { q: "New question?", a: "Answer here." }] }));
  const removeFaq  = (i) => setD(p => ({ ...p, faqs: p.faqs.filter((_, j) => j !== i) }));

  return (
    <div>
      <Field label="Heading"      value={d.heading}    onChange={v => setD(p => ({ ...p, heading: v }))} />
      <Field label="Heading Span" value={d.headingSpan} onChange={v => setD(p => ({ ...p, headingSpan: v }))} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>FAQ Items</div>
      {(d.faqs || []).map((faq, i) => (
        <div key={i} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "12px", marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <b style={{ fontSize: "13px", color: "#6b7280" }}>FAQ #{i + 1}</b>
            <button onClick={() => removeFaq(i)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "3px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}>Remove</button>
          </div>
          <Field label="Question" value={faq.q} onChange={v => updateFaq(i, "q", v)} />
          <Field label="Answer"   value={faq.a} onChange={v => updateFaq(i, "a", v)} textarea />
        </div>
      ))}
      <button onClick={addFaq} style={{ background: "#6366f1", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", marginBottom: "16px", fontSize: "13px" }}>+ Add FAQ</button>
      <br />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function FooterEditor() {
  const { data, saveContent } = useContent("footer");
  const [d, setD] = useState(data || { topHeading: "Make every occasion count", topSubtext: "Stay ahead with exclusive tips and inspiration for your next celebration", rating: "4.8", reviewCount: "2K+ reviews" });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("footer", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div>
      <Field label="Top Heading"   value={d.topHeading}  onChange={f("topHeading")} />
      <Field label="Top Subtext"   value={d.topSubtext}  onChange={f("topSubtext")} textarea />
      <Field label="Rating Number" value={d.rating}      onChange={f("rating")} />
      <Field label="Review Count"  value={d.reviewCount} onChange={f("reviewCount")} />
      <ImageField label="Logo" value={d.logoImage} onChange={f("logoImage")} />
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

function PremiumEditor() {
  const { data, saveContent } = useContent("premium");
  const [d, setD] = useState(data || {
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
  });
  const [saved, setSaved] = useState(false);
  const f = (k) => (v) => setD(prev => ({ ...prev, [k]: v }));
  const save = async () => { await saveContent("premium", d); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const updateFeat  = (i, k, v) => { const features = [...(d.features || [])]; features[i] = { ...features[i], [k]: v }; setD(p => ({ ...p, features })); };

  return (
    <div>
      <Field label="Heading"    value={d.heading}   onChange={f("heading")} />
      <Field label="Subtitle"   value={d.subtitle}  onChange={f("subtitle")} textarea />
      <Field label="Price"      value={d.price}     onChange={f("price")} />
      <Field label="Price Note" value={d.priceNote} onChange={f("priceNote")} />
      <Field label="Button Text" value={d.btnText}  onChange={f("btnText")} />
      <div style={{ margin: "16px 0 8px", fontWeight: 700, color: "#1f2937" }}>Features</div>
      {(d.features || []).map((feat, i) => (
        <div key={i} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "12px", marginBottom: "12px" }}>
          <b style={{ fontSize: "13px", color: "#6b7280" }}>Feature {i + 1}</b>
          <Field label="Icon"  value={feat.icon}  onChange={v => updateFeat(i, "icon",  v)} />
          <Field label="Title" value={feat.title} onChange={v => updateFeat(i, "title", v)} />
          <Field label="Desc"  value={feat.desc}  onChange={v => updateFeat(i, "desc",  v)} textarea />
        </div>
      ))}
      <SaveBtn onClick={save} saved={saved} />
    </div>
  );
}

// ─── Gallery Manager (Admin) ─────────────────────────────────────────────────
const LOCAL_ASSETS = {
  "One.jpg":    require("../assets/One.jpg"),
  "twoo.png":   require("../assets/twoo.png"),
  "three.jpg":  require("../assets/three.jpg"),
  "four.png":   require("../assets/four.png"),
  "five.jpg":   require("../assets/five.jpg"),
  "six.png":    require("../assets/six.png"),
  "seven.jpg":  require("../assets/seven.jpg"),
  "eight.png":  require("../assets/eight.png"),
  "nine.jpg":   require("../assets/nine.jpg"),
  "ten.jpg":    require("../assets/ten.jpg"),
  "eleven.jpg": require("../assets/eleven.jpg"),
  "twelve.jpg": require("../assets/twelve.jpg"),
};

function getPhotoUrl(photo) {
  if (photo.source === "local") return LOCAL_ASSETS[photo.filename] || "";
  return `${API}/uploads/${photo.filename}`;
}

function GalleryManagerEditor() {
  const navigate = useNavigate();
  const [photos,   setPhotos]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadFile,  setUploadFile]  = useState(null);
  const [editingId,   setEditingId]   = useState(null);
  const [editTitle,   setEditTitle]   = useState("");
  const [msg,         setMsg]         = useState("");
  const [msgType,     setMsgType]     = useState("success");
  const fileInputRef = useRef(null);

  const showMsg = (text, type = "success") => {
    setMsg(text); setMsgType(type);
    setTimeout(() => setMsg(""), 3000);
  };

  const loadPhotos = () => {
    setLoading(true);
    fetch(`${API}/api/gallery`)
      .then(r => r.json())
      .then(d => { setPhotos(d.photos || []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadPhotos(); }, []);

  const handleUpload = async () => {
    if (!uploadFile) return showMsg("Please select a file", "error");
    if (!uploadTitle.trim()) return showMsg("Please enter a title", "error");
    const ext = uploadFile.name.split(".").pop().toLowerCase();
    if (ext !== "svg" || uploadFile.type !== "image/svg+xml") return showMsg("Only SVG files allowed", "error");
    setUploading(true);
    const fd = new FormData();
    fd.append("photo", uploadFile);
    fd.append("title", uploadTitle.trim());
    try {
      const res  = await fetch(`${API}/api/gallery/upload`, { method:"POST", body:fd });
      const data = await res.json();
      if (data.success) {
        showMsg("✓ Photo uploaded successfully");
        setUploadTitle(""); setUploadFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        loadPhotos();
      } else { showMsg(data.message || "Upload failed", "error"); }
    } catch { showMsg("Upload error", "error"); }
    setUploading(false);
  };

  const handleDelete = async (photo) => {
    if (!window.confirm(`Delete "${photo.title}"? ${photo.source === "local" ? "Note: original local file will not be deleted, only removed from gallery." : "The uploaded file will be permanently deleted."}`)) return;
    try {
      const res  = await fetch(`${API}/api/gallery/${photo.id}`, { method:"DELETE" });
      const data = await res.json();
      if (data.success) { showMsg("✓ Photo removed from gallery"); loadPhotos(); }
      else showMsg(data.message || "Delete failed", "error");
    } catch { showMsg("Delete error", "error"); }
  };

  const startEdit = (photo) => { setEditingId(photo.id); setEditTitle(photo.title); };

  const saveEdit = async (photo) => {
    try {
      const res  = await fetch(`${API}/api/gallery/${photo.id}`, { method:"PATCH", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ title: editTitle }) });
      const data = await res.json();
      if (data.success) { showMsg("✓ Title updated"); setEditingId(null); loadPhotos(); }
      else showMsg(data.message || "Update failed", "error");
    } catch { showMsg("Update error", "error"); }
  };

  return (
    <div>
      {msg && (
        <div style={{ background: msgType === "error" ? "#fef2f2" : "#f0fdf4", border:`1px solid ${msgType==="error"?"#fca5a5":"#86efac"}`, color: msgType==="error"?"#dc2626":"#166534", borderRadius:"8px", padding:"10px 14px", marginBottom:"16px", fontSize:"13px", fontWeight:600 }}>
          {msg}
        </div>
      )}

      {/* Upload section */}
      <div style={{ background:"#f8fafc", border:"2px dashed #cbd5e1", borderRadius:"12px", padding:"20px", marginBottom:"24px" }}>
        <div style={{ fontWeight:700, fontSize:"15px", color:"#1e293b", marginBottom:"14px" }}> Upload New Photo</div>
        <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
          <div>
            <label style={{ fontSize:"12px", fontWeight:600, color:"#475569", display:"block", marginBottom:"4px" }}>Card Title</label>
            <input value={uploadTitle} onChange={e => setUploadTitle(e.target.value)} placeholder="e.g. Birthday Card"
              style={{ width:"100%", boxSizing:"border-box", padding:"8px 12px", border:"1px solid #d1d5db", borderRadius:"6px", fontSize:"13px" }} />
          </div>
          <div>
            <label style={{ fontSize:"12px", fontWeight:600, color:"#475569", display:"block", marginBottom:"4px" }}>Photo (SVG only)</label>
            <input ref={fileInputRef} type="file" accept=".svg,image/svg+xml" onChange={e => setUploadFile(e.target.files[0])}
              style={{ width:"100%", fontSize:"13px" }} />
          </div>
          <button onClick={handleUpload} disabled={uploading} style={{ background: uploading ? "#94a3b8" : "#3b82f6", color:"#fff", border:"none", padding:"10px 20px", borderRadius:"8px", cursor: uploading ? "not-allowed" : "pointer", fontWeight:700, fontSize:"13px" }}>
            {uploading ? "Uploading…" : "Upload Photo"}
          </button>
        </div>
      </div>

      {/* Photo grid */}
      <div style={{ fontWeight:700, fontSize:"15px", color:"#1e293b", marginBottom:"14px" }}>
         All Photos ({photos.length})
      </div>

      {loading ? (
        <div style={{ textAlign:"center", padding:"30px", color:"#94a3b8" }}>Loading…</div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:"14px" }}>
          {photos.map(photo => (
            <div key={photo.id} style={{ background:"#fff", borderRadius:"10px", border:"1px solid #e2e8f0", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ position:"relative" }}>
                <img src={getPhotoUrl(photo)} alt={photo.title} style={{ width:"100%", height:"160px", objectFit:"cover", display:"block" }} />
                <div style={{ position:"absolute", top:"6px", right:"6px", background: photo.source==="uploaded" ? "#8b5cf6" : "", color:"#fff", fontSize:"10px", fontWeight:700, padding:"2px 7px", borderRadius:"4px" }}>
                  {photo.source === "uploaded" ? "UPLOADED" : ""}
                </div>
              </div>
              <div style={{ padding:"10px" }}>
                {editingId === photo.id ? (
                  <div>
                    <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
                      style={{ width:"100%", boxSizing:"border-box", padding:"5px 8px", border:"1px solid #3b82f6", borderRadius:"5px", fontSize:"12px", marginBottom:"6px" }} />
                    <div style={{ display:"flex", gap:"5px" }}>
                      <button onClick={() => saveEdit(photo)} style={{ flex:1, background:"#3b82f6", color:"#fff", border:"none", padding:"5px", borderRadius:"5px", cursor:"pointer", fontSize:"11px", fontWeight:700 }}>Save</button>
                      <button onClick={() => setEditingId(null)} style={{ flex:1, background:"#e2e8f0", color:"#475569", border:"none", padding:"5px", borderRadius:"5px", cursor:"pointer", fontSize:"11px" }}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize:"13px", fontWeight:600, color:"#1e293b", marginBottom:"8px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{photo.title}</div>
                    <div style={{ display:"flex", gap:"5px" }}>
                      <button onClick={() => startEdit(photo)} style={{ flex:1, background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0", padding:"5px", borderRadius:"5px", cursor:"pointer", fontSize:"11px", fontWeight:600 }}>Edit</button>
                      <button onClick={() => navigate(`/editor/${photo.id}`)} style={{ flex:1, background:"#eff6ff", color:"#3b82f6", border:"1px solid #bfdbfe", padding:"5px", borderRadius:"5px", cursor:"pointer", fontSize:"11px", fontWeight:600 }}> Open</button>
                      <button onClick={() => handleDelete(photo)} style={{ background:"#fef2f2", color:"#dc2626", border:"1px solid #fecaca", padding:"5px 8px", borderRadius:"5px", cursor:"pointer", fontSize:"11px", fontWeight:600 }}>Del</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── page registry ─────────────────────────────────────────────────────────────
const PAGE_REGISTRY = [
  { key: "page1",   title: "Page 1",          Editor: PageOneEditor },
  { key: "page2",   title: "Page 2",          Editor: PageTwoEditor },
  { key: "page3",   title: "Page 3",          Editor: PageThreeEditor },
  { key: "page4",   title: "Page 4",          Editor: PageFourEditor },
  { key: "page5",   title: "Page 5",          Editor: PageFiveEditor },
  { key: "page6",   title: "Page 6",          Editor: PageSixEditor },
  { key: "page7",   title: "Page 7",          Editor: PageSevenEditor },
  { key: "page8",   title: "Page 8",          Editor: PageEightEditor },
  { key: "page9",   title: "Page 9 ",         Editor: PageNineEditor },
  { key: "page10",  title: "Page 10",         Editor: PageTenEditor },
  { key: "page11",  title: "Page 11 ",   Editor: PageElevenEditor },
  { key: "page12",  title: "Page 12 ",            Editor: PageTwelveEditor },
  { key: "footer",  title: "Footer",                    Editor: FooterEditor },
  { key: "premium", title: "Premium Page",              Editor: PremiumEditor },
  { key: "gallery", title: "Gallery Manager",           Editor: GalleryManagerEditor },
];

// ─── main admin panel ──────────────────────────────────────────────────────────
export default function AdminPanel() {
  const navigate  = useNavigate();
  const [selected, setSelected] = useState(null);

  const page   = selected ? PAGE_REGISTRY.find(p => p.key === selected) : null;
  const Editor = page?.Editor;

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"Inter, Arial, sans-serif", background:"#f1f5f9" }}>

      {/* Sidebar */}
      <div style={{ width:"270px", background:"white", color:"#050000", display:"flex", flexDirection:"column", flexShrink:0 }}>
        <div style={{ padding:"24px 20px 16px", borderBottom:"1px solid #334155" }}>
          <div style={{ fontSize:"18px", fontWeight:700, marginBottom:"4px" }}>Admin Panel</div>
          
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"12px" }}>
          <div style={{ fontSize:"11px", fontWeight:700, color:"#000408", textTransform:"uppercase", letterSpacing:"1px", padding:"8px 8px 4px" }}>Pages</div>
          {PAGE_REGISTRY.map(p => (
            <button key={p.key} onClick={() => setSelected(p.key)} style={{
              width:"100%", textAlign:"left", background: selected === p.key ? "#e3e4e6" : "transparent",
              color: selected === p.key ? "#050000" : "#cbd5e1",
              border:"none", borderRadius:"8px", padding:"10px 12px",
              cursor:"pointer", fontSize:"13px", marginBottom:"2px",
              display:"flex", alignItems:"center", gap:"8px",
              transition:"background 0.15s",
            }}>
              <span>{p.icon}</span> {p.title}
            </button>
          ))}
        </div>
        <div style={{ padding:"16px 12px", borderTop:"1px solid #334155" }}>
          <button onClick={() => navigate("/")} style={{
            width:"100%", background:"#0d54fc", color:"#f7f7f7",
            border:"1px solid #eaeff7", borderRadius:"8px", padding:"10px",
            cursor:"pointer", fontSize:"13px",
          }}>
          go to Website
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div style={{ background:"#fff", borderBottom:"1px solid #e2e8f0", padding:"16px 28px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:"20px", fontWeight:700, color:"#0f172a" }}>
              {page ? ` ${page.title}` : "Dashboard"}
            </div>
            <div style={{ fontSize:"13px", color:"#94a3b8", marginTop:"2px" }}>
              {page ? " " : ""}
            </div>
          </div>
          {page && (
            <button onClick={() => setSelected(null)} style={{ background:"#0a7df0", color:"#fafbfd", border:"1px solid #e2e8f0", padding:"8px 16px", borderRadius:"8px", cursor:"pointer", fontSize:"13px" }}>
             Dashboard
            </button>
          )}
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"28px" }}>
          {!page ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(230px, 1fr))", gap:"16px" }}>
              {PAGE_REGISTRY.map(p => (
                <div key={p.key} onClick={() => setSelected(p.key)} style={{
                  background:"#fff", borderRadius:"12px", padding:"20px",
                  cursor:"pointer", border:"1px solid #e2e8f0",
                  boxShadow:"0 1px 4px rgba(0,0,0,0.06)",
                  transition:"box-shadow 0.2s, transform 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow="0 4px 16px rgba(59,130,246,0.15)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.06)";    e.currentTarget.style.transform="translateY(0)"; }}
                >
                  <div style={{ fontSize:"28px", marginBottom:"10px" }}>{p.icon}</div>
                  <div style={{ fontWeight:700, fontSize:"15px", color:"#1e293b", marginBottom:"6px" }}>{p.title}</div>
                  
                  <div style={{ background:"#3b82f6", color:"#fff", borderRadius:"6px", padding:"6px 12px", fontSize:"12px", fontWeight:600, display:"inline-block" }}>
                    Edit 
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ background:"#fff", borderRadius:"12px", padding:"28px", border:"1px solid #e2e8f0", maxWidth: selected === "gallery" ? "1000px" : "760px" }}>
              <Editor />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
