import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000";

// Local asset map for original 12 cards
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

function getImageUrl(photo) {
  if (photo.source === "local") return LOCAL_ASSETS[photo.filename] || "";
  return `${API}/uploads/${photo.filename}`;
}

export default function Gallery() {
  const navigate = useNavigate();
  const [photos,  setPhotos]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/gallery`)
      .then(r => r.json())
      .then(d => { setPhotos(d.photos || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight:"100vh", background:"#f8fafc" }}>

      {/* Header */}
      

      {/* Grid */}
      <div style={{ padding:"40px", maxWidth:"1400px", margin:"0 auto" }}>
        {loading ? (
          <div style={{ textAlign:"center", padding:"60px", color:"#64748b", fontSize:"18px" }}>Loading gallery…</div>
        ) : photos.length === 0 ? (
          <div style={{ textAlign:"center", padding:"60px", color:"#94a3b8", fontSize:"16px" }}>
            No cards yet. Check back soon!
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px,1fr))", gap:"24px" }}>
            {photos.map(photo => (
              <div key={photo.id} style={{
                background:"#fff", borderRadius:"16px", overflow:"hidden",
                boxShadow:"0 2px 12px rgba(0,0,0,0.08)", transition:"transform 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)";    e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.08)"; }}
              >
                <div style={{ position:"relative", overflow:"hidden" }}>
                  <img
                    src={getImageUrl(photo)}
                    alt={photo.title}
                    style={{ width:"100%", height:"280px", objectFit:"cover", display:"block" }}
                  />
                  <div style={{
                    position:"absolute", inset:0, background:"rgba(0,0,0,0)", display:"flex",
                    alignItems:"center", justifyContent:"center", transition:"background 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background="rgba(0,0,0,0.35)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="rgba(0,0,0,0)"; }}
                    onClick={() => navigate(`/editor/${photo.id}`)}
                  >
                    <div style={{ opacity:0, transition:"opacity 0.2s", color:"#fff", fontSize:"15px", fontWeight:700, background:"rgba(59,130,246,0.9)", padding:"10px 20px", borderRadius:"8px" }}
                      onMouseEnter={e => { e.currentTarget.style.opacity="1"; }}
                    >
                     Edit Photo
                    </div>
                  </div>
                </div>
                <div style={{ padding:"16px" }}>
                  <h3 style={{ margin:"0 0 12px", fontSize:"16px", fontWeight:700, color:"#1e293b" }}>{photo.title}</h3>
                  <div style={{ display:"flex", gap:"8px" }}>
                    <button
                      onClick={() => navigate(`/editor/${photo.id}`)}
                      style={{ flex:1, background:"#3b82f6", color:"#fff", border:"none", padding:"10px", borderRadius:"8px", cursor:"pointer", fontWeight:600, fontSize:"13px" }}
                    >
                      Edit Photo
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
