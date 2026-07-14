// import React, { useState, useRef, useEffect, useCallback } from "react";
// import { useParams, useNavigate } from "react-router-dom";

// const API = "http://localhost:5000";

// const LOCAL_ASSETS = {
//   "One.jpg":    require("../assets/One.jpg"),
//   "twoo.png":   require("../assets/twoo.png"),
//   "three.jpg":  require("../assets/three.jpg"),
//   "four.png":   require("../assets/four.png"),
//   "five.jpg":   require("../assets/five.jpg"),
//   "six.png":    require("../assets/six.png"),
//   "seven.jpg":  require("../assets/seven.jpg"),
//   "eight.png":  require("../assets/eight.png"),
//   "nine.jpg":   require("../assets/nine.jpg"),
//   "ten.jpg":    require("../assets/ten.jpg"),
//   "eleven.jpg": require("../assets/eleven.jpg"),
//   "twelve.jpg": require("../assets/twelve.jpg"),
// };

// function getImageUrl(photo) {
//   if (!photo) return "";
//   if (photo.source === "local") return LOCAL_ASSETS[photo.filename] || "";
//   return `${API}/uploads/${photo.filename}`;
// }

// function buildFilter(f) {
//   return `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%) blur(${f.blur}px) sepia(${f.sepia}%) grayscale(${f.grayscale}%) hue-rotate(${f.hue}deg) invert(${f.invert}%)`;
// }

// const FILTER_PRESETS = [
//   { name:"Normal",   f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
//   { name:"Vivid",    f:{brightness:110,contrast:120,saturation:150,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
//   { name:"Matte",    f:{brightness:105,contrast:90, saturation:80, blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
//   { name:"B&W",      f:{brightness:100,contrast:110,saturation:100,blur:0,sepia:0, grayscale:100,hue:0,  invert:0  }},
//   { name:"Sepia",    f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:80,grayscale:0,  hue:0,  invert:0  }},
//   { name:"Cool",     f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:200,invert:0  }},
//   { name:"Warm",     f:{brightness:105,contrast:100,saturation:110,blur:0,sepia:20,grayscale:0,  hue:10, invert:0  }},
//   { name:"Dramatic", f:{brightness:90, contrast:150,saturation:120,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
//   { name:"Dreamy",   f:{brightness:115,contrast:85, saturation:90, blur:1,sepia:10,grayscale:0,  hue:0,  invert:0  }},
//   { name:"Invert",   f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:0,  invert:100}},
// ];
// const DEFAULT_FILTERS = FILTER_PRESETS[0].f;

// // ── Parse SVG, extract text nodes with bounding info ─────────────────────────
// async function loadSvgDoc(url) {
//   const res = await fetch(url);
//   const raw = await res.text();
//   const parser = new DOMParser();
//   const doc = parser.parseFromString(raw, "image/svg+xml");

//   // Check for parse error
//   const err = doc.querySelector("parsererror");
//   if (err) throw new Error("SVG parse error");

//   const collected = [];
//   let counter = 0;

//   const visit = (el) => {
//     const tag = (el.tagName || "").toLowerCase().replace(/.*:/, ""); // strip namespace
//     if (tag === "text" || tag === "tspan") {
//       const childTextEls = Array.from(el.children).filter(c => {
//         const ct = (c.tagName || "").toLowerCase().replace(/.*:/, "");
//         return ct === "tspan" || ct === "text";
//       });
//       const directText = Array.from(el.childNodes)
//         .filter(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
//         .map(n => n.textContent)
//         .join("");

//       if (directText) {
//         counter++;
//         // Read style/attributes for font info
//         const style    = el.getAttribute("style") || "";
//         const fillAttr = el.getAttribute("fill") || "";
//         const fontSize = el.getAttribute("font-size") ||
//           (style.match(/font-size\s*:\s*([\d.]+)/) || [])[1] || "16";
//         const fill     = fillAttr ||
//           (style.match(/fill\s*:\s*([^;]+)/) || [])[1] || "#000000";
//         const x = parseFloat(el.getAttribute("x") || el.getAttribute("cx") || "0");
//         const y = parseFloat(el.getAttribute("y") || el.getAttribute("cy") || "0");

//         collected.push({
//           id: counter,
//           value: directText,
//           el,
//           textNode: Array.from(el.childNodes).find(
//             n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
//           ),
//           x, y,
//           fontSize: parseFloat(fontSize) || 16,
//           fill: /^#[0-9a-fA-F]{3,8}$/.test(fill.trim()) ? fill.trim() : "#000000",
//         });
//       }
//       childTextEls.forEach(c => visit(c));
//     } else {
//       Array.from(el.children).forEach(c => visit(c));
//     }
//   };

//   const svgEl = doc.querySelector("svg");
//   if (!svgEl) throw new Error("No <svg> element found");
//   Array.from(svgEl.children).forEach(c => visit(c));

//   // Read viewBox/width/height for scaling
//   const vb = svgEl.getAttribute("viewBox");
//   let vbW = parseFloat(svgEl.getAttribute("width") || "800");
//   let vbH = parseFloat(svgEl.getAttribute("height") || "600");
//   if (vb) {
//     const parts = vb.split(/[\s,]+/);
//     if (parts.length === 4) { vbW = parseFloat(parts[2]); vbH = parseFloat(parts[3]); }
//   }

//   return { doc, textNodes: collected, vbW, vbH };
// }

// function serializeSvg(doc) {
//   const svgEl = doc.querySelector("svg");
//   return new XMLSerializer().serializeToString(svgEl || doc);
// }
// function svgToDataUrl(str) {
//   return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
// }

// // ── Main component ────────────────────────────────────────────────────────────
// export default function PhotoEditor() {
//   const { id }   = useParams();
//   const navigate = useNavigate();

//   const canvasRef  = useRef(null);
//   const imgRef     = useRef(new Image());
//   const svgWrapRef = useRef(null); // wraps the live SVG for inline editing

//   const [photo,   setPhoto]   = useState(null);
//   const [loading, setLoading] = useState(true);

//   // SVG state
//   const [svgDoc,     setSvgDoc]     = useState(null);
//   const [svgTexts,   setSvgTexts]   = useState([]);   // [{id,value,el,textNode,x,y,fontSize,fill}]
//   const [svgVb,      setSvgVb]      = useState({ w:800, h:600 });
//   const [svgPreview, setSvgPreview] = useState("");   // data URL, also fed to canvas
//   const [svgLoading, setSvgLoading] = useState(false);
//   const [svgErr,     setSvgErr]     = useState("");

//   // Inline editing: which text element is being edited on the card
//   const [editingId,  setEditingId]  = useState(null); // id of svgTexts entry
//   const [editValue,  setEditValue]  = useState("");
//   const [hoverIdx,   setHoverIdx]   = useState(null);

//   // Raster editor
//   const [filters,    setFilters]    = useState({ ...DEFAULT_FILTERS });
//   const [rotation,   setRotation]   = useState(0);
//   const [flipH,      setFlipH]      = useState(false);
//   const [flipV,      setFlipV]      = useState(false);
//   const [activeTab,  setActiveTab]  = useState("adjust");
//   const [crop,       setCrop]       = useState({ active:false, x:0, y:0, w:0, h:0 });
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart,  setDragStart]  = useState(null);

//   const isSvg = photo?.filename?.toLowerCase().endsWith(".svg");

//   // ── Load photo ─────────────────────────────────────────────────────────────
//   useEffect(() => {
//     fetch(`${API}/api/gallery`)
//       .then(r => r.json())
//       .then(data => {
//         const found = data.photos?.find(p => p.id === parseInt(id));
//         setPhoto(found || null);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, [id]);

//   // ── Load SVG ───────────────────────────────────────────────────────────────
//   useEffect(() => {
//     if (!photo || !photo.filename?.toLowerCase().endsWith(".svg")) return;
//     setSvgLoading(true);
//     setSvgErr("");
//     loadSvgDoc(getImageUrl(photo))
//       .then(({ doc, textNodes, vbW, vbH }) => {
//         setSvgDoc(doc);
//         setSvgTexts(textNodes);
//         setSvgVb({ w: vbW, h: vbH });
//         setSvgPreview(svgToDataUrl(serializeSvg(doc)));
//         setSvgLoading(false);
//       })
//       .catch(e => { setSvgErr(e.message); setSvgLoading(false); });
//   }, [photo]);

//   // ── Canvas draw ────────────────────────────────────────────────────────────
//   const draw = useCallback(() => {
//     const canvas = canvasRef.current;
//     if (!canvas || !imgRef.current.complete) return;
//     const img = imgRef.current;
//     const ctx = canvas.getContext("2d");
//     canvas.width  = img.naturalWidth  || 800;
//     canvas.height = img.naturalHeight || 600;
//     ctx.save();
//     ctx.filter = buildFilter(filters);
//     ctx.translate(canvas.width / 2, canvas.height / 2);
//     ctx.rotate((rotation * Math.PI) / 180);
//     ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
//     ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
//     ctx.restore();
//     if (crop.active && crop.w && crop.h) {
//       ctx.save();
//       ctx.strokeStyle = "#3b82f6"; ctx.lineWidth = 3;
//       ctx.setLineDash([8,4]);
//       ctx.strokeRect(crop.x, crop.y, crop.w, crop.h);
//       ctx.fillStyle = "rgba(59,130,246,0.1)";
//       ctx.fillRect(crop.x, crop.y, crop.w, crop.h);
//       ctx.restore();
//     }
//   }, [filters, rotation, flipH, flipV, crop]);

//   useEffect(() => {
//     if (!photo) return;
//     const url = isSvg && svgPreview ? svgPreview : getImageUrl(photo);
//     const img = imgRef.current;
//     img.crossOrigin = "anonymous";
//     img.onload = draw;
//     img.src = url;
//   }, [photo, draw, isSvg, svgPreview]);

//   useEffect(() => { draw(); }, [draw]);

//   // ── Inline SVG text editing ────────────────────────────────────────────────
//   // When user clicks a text element on the SVG card, open inline editor
//   const startEdit = (t) => {
//     setEditingId(t.id);
//     setEditValue(t.value);
//   };

//   const commitEdit = () => {
//     if (editingId === null) return;
//     const idx = svgTexts.findIndex(t => t.id === editingId);
//     if (idx === -1) { setEditingId(null); return; }

//     setSvgTexts(prev => {
//       const next = [...prev];
//       const entry = { ...next[idx], value: editValue };
//       if (entry.textNode) {
//         entry.textNode.textContent = editValue;
//       } else if (entry.el) {
//         entry.el.textContent = editValue;
//       }
//       next[idx] = entry;
//       return next;
//     });

//     if (svgDoc) setSvgPreview(svgToDataUrl(serializeSvg(svgDoc)));
//     setEditingId(null);
//   };

//   const cancelEdit = () => setEditingId(null);

//   // ── Downloads ──────────────────────────────────────────────────────────────
//   const downloadSvg = () => {
//     if (!svgDoc) return;
//     const blob = new Blob([serializeSvg(svgDoc)], { type:"image/svg+xml" });
//     const url  = URL.createObjectURL(blob);
//     const a    = document.createElement("a");
//     a.href = url;
//     a.download = `edited-${photo.filename.replace(/\.[^/.]+$/, "")}.svg`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const downloadPng = () => {
//     draw();
//     setTimeout(() => {
//       const canvas = canvasRef.current;
//       canvas.toBlob(blob => {
//         const url = URL.createObjectURL(blob);
//         const a   = document.createElement("a");
//         a.href = url;
//         a.download = `edited-${photo.filename.replace(/\.[^/.]+$/, "")}.png`;
//         a.click();
//         URL.revokeObjectURL(url);
//       }, "image/png", 0.97);
//     }, 80);
//   };

//   const downloadOriginal = () => {
//     const a = document.createElement("a");
//     a.href = getImageUrl(photo);
//     a.download = `original-${photo.filename}`;
//     a.click();
//   };

//   // ── Crop ───────────────────────────────────────────────────────────────────
//   const canvasCoords = e => {
//     const canvas = canvasRef.current;
//     const rect   = canvas.getBoundingClientRect();
//     return {
//       x: (e.clientX - rect.left) * canvas.width  / rect.width,
//       y: (e.clientY - rect.top)  * canvas.height / rect.height,
//     };
//   };
//   const onMouseDown = e => {
//     if (activeTab !== "crop") return;
//     const p = canvasCoords(e);
//     setDragStart(p); setIsDragging(true);
//     setCrop({ active:true, ...p, w:0, h:0 });
//   };
//   const onMouseMove = e => {
//     if (!isDragging || !dragStart) return;
//     const p = canvasCoords(e);
//     setCrop(prev => ({ ...prev, w: p.x - dragStart.x, h: p.y - dragStart.y }));
//   };
//   const onMouseUp = () => setIsDragging(false);
//   const applyCrop = () => {
//     const canvas = canvasRef.current;
//     const ctx    = canvas.getContext("2d");
//     const { x, y, w, h } = crop;
//     if (!w || !h) return;
//     const cx = w < 0 ? x + w : x, cy = h < 0 ? y + h : y;
//     const cw = Math.abs(w), ch = Math.abs(h);
//     const data = ctx.getImageData(cx, cy, cw, ch);
//     canvas.width = cw; canvas.height = ch;
//     ctx.putImageData(data, 0, 0);
//     setCrop({ active:false, x:0, y:0, w:0, h:0 });
//     setActiveTab("adjust");
//   };

//   const resetAll = () => {
//     setFilters({ ...DEFAULT_FILTERS });
//     setRotation(0); setFlipH(false); setFlipV(false);
//     setCrop({ active:false, x:0, y:0, w:0, h:0 });
//   };

//   // ── Guards ─────────────────────────────────────────────────────────────────
//   if (loading) return (
//     <div style={centerSc}>
//       <div style={{ color:"#fff", fontSize:"18px" }}>Loading editor…</div>
//     </div>
//   );
//   if (!photo) return (
//     <div style={centerSc}>
//       <span style={{ color:"#fff" }}>Photo not found. </span>
//       <button onClick={() => navigate("/Gallery")} style={{ color:"#60a5fa", background:"none", border:"none", cursor:"pointer" }}>← Back</button>
//     </div>
//   );

//   // ── Styles ─────────────────────────────────────────────────────────────────
//   const tabs = [
//     { key:"adjust",  label:"⚙ Adjust"  },
//     { key:"filters", label:"🎨 Filters" },
//     { key:"crop",    label:"✂ Crop"    },
//   ];
//   const tabSt = t => ({
//     flex:1, padding:"12px 6px", border:"none", cursor:"pointer",
//     fontWeight:700, fontSize:"12px", background:"transparent",
//     borderBottom: activeTab === t ? "3px solid #6366f1" : "3px solid transparent",
//     color: activeTab === t ? "#6366f1" : "#94a3b8",
//     transition:"all 0.15s",
//   });
//   const panel = { background:"#f8fafc", borderRadius:"12px", padding:"16px", marginBottom:"12px", border:"1px solid #e2e8f0" };
//   const sliders = [
//     { label:"Brightness", key:"brightness", min:0, max:200, step:1 },
//     { label:"Contrast",   key:"contrast",   min:0, max:200, step:1 },
//     { label:"Saturation", key:"saturation", min:0, max:300, step:1 },
//     { label:"Sepia",      key:"sepia",      min:0, max:100, step:1 },
//     { label:"Grayscale",  key:"grayscale",  min:0, max:100, step:1 },
//     { label:"Hue",        key:"hue",        min:0, max:360, step:1 },
//     { label:"Blur",       key:"blur",       min:0, max:10,  step:0.1 },
//     { label:"Invert",     key:"invert",     min:0, max:100, step:1 },
//   ];

//   // ── SVG interactive card ────────────────────────────────────────────────────
//   // Renders the SVG inline so we can overlay clickable hit-areas on every
//   // <text> element. When clicked, a positioned <input> appears right on top.
//   const SvgCard = () => {
//     if (svgLoading) return (
//       <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"400px", color:"#94a3b8" }}>
//         Parsing SVG…
//       </div>
//     );
//     if (svgErr && !svgPreview) return (
//       <div style={{ color:"#ef4444", padding:"20px", fontSize:"14px" }}>Could not load SVG: {svgErr}</div>
//     );

//     // Aspect ratio box based on SVG viewBox
//     const aspectPadding = (svgVb.h / svgVb.w * 100).toFixed(2) + "%";

//     return (
//       <div style={{ width:"100%", maxWidth:"860px" }}>
//         {/* Hint bar */}
//         {svgTexts.length > 0 && (
//           <div style={{
//             display:"flex", alignItems:"center", gap:"8px",
//             background:"#eff6ff", border:"1px solid #bfdbfe",
//             borderRadius:"10px", padding:"10px 16px", marginBottom:"12px",
//             fontSize:"13px", color:"#1d4ed8",
//           }}>
//             <span style={{ fontSize:"18px" }}>✏️</span>
//             <span>Click any text on the card to edit it directly.</span>
//           </div>
//         )}

//         {/* SVG container — aspect-ratio box so it scales responsively */}
//         <div style={{
//           position:"relative", width:"100%", paddingBottom: aspectPadding,
//           background:"#f1f5f9", borderRadius:"14px",
//           boxShadow:"0 8px 32px rgba(0,0,0,0.13)", overflow:"hidden",
//         }} ref={svgWrapRef}>

//           {/* The actual SVG image as background */}
//           <img
//             src={svgPreview}
//             alt={photo.title}
//             style={{
//               position:"absolute", inset:0, width:"100%", height:"100%",
//               objectFit:"contain", borderRadius:"14px",
//               filter: buildFilter(filters),
//             }}
//           />

//           {/* Clickable hit-areas for every text element */}
//           {svgTexts.map((t, idx) => {
//             const isEditing = editingId === t.id;
//             const isHover   = hoverIdx  === idx;

//             // Scale the SVG coordinate to the container percentage
//             const leftPct = (t.x / svgVb.w * 100).toFixed(2) + "%";
//             const topPct  = ((t.y - t.fontSize) / svgVb.h * 100).toFixed(2) + "%";
//             const wPct    = Math.min(80, ((svgVb.w - t.x) / svgVb.w * 100)).toFixed(2) + "%";
//             const hPct    = ((t.fontSize * 1.5) / svgVb.h * 100).toFixed(2) + "%";

//             return (
//               <div
//                 key={t.id}
//                 style={{
//                   position:"absolute",
//                   left: leftPct,
//                   top:  topPct,
//                   width: wPct,
//                   minHeight: hPct,
//                   cursor: "text",
//                   zIndex: 10,
//                   borderRadius: "4px",
//                   outline: isEditing
//                     ? "2px solid #6366f1"
//                     : isHover ? "2px dashed rgba(99,102,241,0.6)" : "2px dashed transparent",
//                   transition:"outline 0.15s",
//                   boxSizing:"border-box",
//                 }}
//                 onMouseEnter={() => setHoverIdx(idx)}
//                 onMouseLeave={() => setHoverIdx(null)}
//                 onClick={() => !isEditing && startEdit(t)}
//               >
//                 {isEditing ? (
//                   // Inline editor — positioned exactly over the text
//                   <div style={{ position:"relative", width:"100%" }}>
//                     <textarea
//                       autoFocus
//                       value={editValue}
//                       onChange={e => setEditValue(e.target.value)}
//                       onKeyDown={e => {
//                         if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); commitEdit(); }
//                         if (e.key === "Escape") cancelEdit();
//                       }}
//                       onBlur={commitEdit}
//                       style={{
//                         width:"100%",
//                         minHeight: Math.max(36, t.fontSize * 1.8) + "px",
//                         background:"rgba(255,255,255,0.92)",
//                         backdropFilter:"blur(4px)",
//                         border:"none",
//                         borderRadius:"6px",
//                         padding:"4px 8px",
//                         fontSize: Math.max(12, t.fontSize * 0.7) + "px",
//                         color: t.fill || "#1e293b",
//                         fontWeight:700,
//                         resize:"none",
//                         outline:"none",
//                         boxSizing:"border-box",
//                         lineHeight:1.3,
//                         boxShadow:"0 2px 16px rgba(99,102,241,0.25)",
//                         fontFamily:"inherit",
//                       }}
//                     />
//                     {/* Tiny action bar below the input */}
//                     <div style={{
//                       position:"absolute", top:"100%", left:0,
//                       display:"flex", gap:"6px", marginTop:"4px", zIndex:20,
//                     }}>
//                       <button
//                         onMouseDown={e => { e.preventDefault(); commitEdit(); }}
//                         style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:"5px", padding:"3px 10px", fontSize:"11px", cursor:"pointer", fontWeight:700, boxShadow:"0 2px 8px rgba(99,102,241,0.3)" }}
//                       >✓ Save</button>
//                       <button
//                         onMouseDown={e => { e.preventDefault(); cancelEdit(); }}
//                         style={{ background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0", borderRadius:"5px", padding:"3px 10px", fontSize:"11px", cursor:"pointer" }}
//                       >✕ Cancel</button>
//                     </div>
//                   </div>
//                 ) : (
//                   // Invisible hit area — show tooltip hint on hover
//                   <div style={{
//                     width:"100%", height:"100%", minHeight: hPct,
//                     display:"flex", alignItems:"center",
//                     opacity: isHover ? 1 : 0,
//                     transition:"opacity 0.15s",
//                   }}>
//                     {isHover && (
//                       <span style={{
//                         background:"rgba(99,102,241,0.85)", color:"#fff",
//                         fontSize:"10px", fontWeight:700, padding:"2px 7px",
//                         borderRadius:"4px", whiteSpace:"nowrap",
//                         pointerEvents:"none",
//                       }}>
//                         click to edit
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             );
//           })}

//           {/* Empty state: no text elements found */}
//           {svgTexts.length === 0 && !svgLoading && (
//             <div style={{
//               position:"absolute", bottom:"12px", left:"50%",
//               transform:"translateX(-50%)",
//               background:"rgba(0,0,0,0.55)", color:"#e2e8f0",
//               borderRadius:"8px", padding:"8px 16px", fontSize:"12px",
//               whiteSpace:"nowrap",
//             }}>
//               No editable text found in this SVG
//             </div>
//           )}
//         </div>

//         {/* Download buttons below the card */}
//         <div style={{ display:"flex", gap:"10px", marginTop:"14px" }}>
//           <button onClick={downloadSvg} style={dlBtn("#7c3aed")}>
//             ⬇ Save as SVG
//           </button>
//           <button onClick={downloadPng} style={dlBtn("#3b82f6")}>
//             ⬇ Save as PNG
//           </button>
//           <button onClick={downloadOriginal} style={{ ...dlBtn("#475569"), background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0" }}>
//             ⬇ Original
//           </button>
//         </div>
//       </div>
//     );
//   };

//   // ── Non-SVG canvas card ────────────────────────────────────────────────────
//   const CanvasCard = () => (
//     <div style={{ width:"100%", maxWidth:"860px" }}>
//       <div style={{ background:"#f8fafc", borderRadius:"16px", padding:"16px", boxShadow:"0 8px 32px rgba(0,0,0,0.10)" }}>
//         <canvas
//           ref={canvasRef}
//           style={{ width:"100%", height:"auto", borderRadius:"10px", display:"block",
//             cursor: activeTab === "crop" ? "crosshair" : "default" }}
//           onMouseDown={onMouseDown}
//           onMouseMove={onMouseMove}
//           onMouseUp={onMouseUp}
//         />
//       </div>
//       {activeTab === "crop" && (
//         <div style={{ marginTop:"10px", background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:"8px", padding:"10px 14px", fontSize:"13px", color:"#1d4ed8" }}>
//           Drag on the image to select crop area, then click <b>Apply Crop</b>
//         </div>
//       )}
//       <div style={{ display:"flex", gap:"10px", marginTop:"14px" }}>
//         <button onClick={downloadPng}      style={dlBtn("#3b82f6")}>⬇ Download PNG</button>
//         <button onClick={downloadOriginal} style={{ ...dlBtn("#fff"), background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0" }}>⬇ Original</button>
//       </div>
//     </div>
//   );

//   // ── Render ─────────────────────────────────────────────────────────────────
//   return (
//     <div style={{ display:"flex", minHeight:"100vh", background:"#f0f4f8", fontFamily:"Inter, system-ui, sans-serif" }}>

//       {/* ── LEFT: card area ── */}
//       <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", padding:"28px 24px", overflowY:"auto" }}>

//         {/* Top bar */}
//         <div style={{ width:"100%", maxWidth:"860px", display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px", flexWrap:"wrap", gap:"10px" }}>
//           <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
//             <button onClick={() => navigate("/Gallery")} style={{ background:"#fff", color:"#374151", border:"1px solid #e5e7eb", padding:"8px 14px", borderRadius:"8px", cursor:"pointer", fontSize:"13px", fontWeight:600 }}>
//               ← Gallery
//             </button>
//             <div>
//               <div style={{ fontWeight:800, fontSize:"17px", color:"#1e293b" }}>{photo.title}</div>
//               <div style={{ fontSize:"12px", color:"#64748b" }}>{isSvg ? "SVG Card — click text to edit" : "Photo Editor"}</div>
//             </div>
//           </div>
//           <button onClick={resetAll} style={{ background:"#fff", color:"#374151", border:"1px solid #e5e7eb", padding:"8px 14px", borderRadius:"8px", cursor:"pointer", fontSize:"13px" }}>
//             ↺ Reset
//           </button>
//         </div>

//         {/* Card */}
//         {isSvg ? <SvgCard /> : <CanvasCard />}

//         {/* For SVG: hidden canvas still used for PNG export */}
//         {isSvg && (
//           <canvas ref={canvasRef} style={{ display:"none" }}
//             onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} />
//         )}
//       </div>

//       {/* ── RIGHT: editor panel ── */}
//       <div style={{ width:"320px", minWidth:"280px", background:"#fff", borderLeft:"1px solid #e5e7eb", display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:"-4px 0 20px rgba(0,0,0,0.04)" }}>

//         {/* Tabs */}
//         <div style={{ display:"flex", borderBottom:"1px solid #e5e7eb", background:"#fafafa", flexShrink:0 }}>
//           {tabs.map(t => (
//             <button key={t.key} style={tabSt(t.key)} onClick={() => setActiveTab(t.key)}>{t.label}</button>
//           ))}
//         </div>

//         <div style={{ flex:1, overflowY:"auto", padding:"16px" }}>

//           {/* ── ADJUST ── */}
//           {activeTab === "adjust" && (
//             <div>
//               <div style={panel}>
//                 <div style={secLabel}>Transform</div>
//                 <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"12px" }}>
//                   <button onClick={() => setRotation(r => r - 90)} style={smBtn}>↺ 90°</button>
//                   <button onClick={() => setRotation(r => r + 90)} style={smBtn}>↻ 90°</button>
//                   <button onClick={() => setFlipH(v => !v)} style={{ ...smBtn, background: flipH ? "#6366f1" : "#f1f5f9", color: flipH ? "#fff" : "#374151" }}>↔ H</button>
//                   <button onClick={() => setFlipV(v => !v)} style={{ ...smBtn, background: flipV ? "#6366f1" : "#f1f5f9", color: flipV ? "#fff" : "#374151" }}>↕ V</button>
//                 </div>
//                 <div style={rowBetween}>
//                   <label style={lbl}>Rotation</label>
//                   <span style={val}>{rotation}°</span>
//                 </div>
//                 <input type="range" min="-180" max="180" value={rotation}
//                   onChange={e => setRotation(parseInt(e.target.value))} style={slSt} />
//               </div>

//               <div style={panel}>
//                 <div style={secLabel}>Adjustments</div>
//                 {sliders.map(s => (
//                   <div key={s.key} style={{ marginBottom:"12px" }}>
//                     <div style={rowBetween}>
//                       <label style={lbl}>{s.label}</label>
//                       <span style={val}>{filters[s.key]}</span>
//                     </div>
//                     <input type="range" min={s.min} max={s.max} step={s.step} value={filters[s.key]}
//                       onChange={e => setFilters(p => ({ ...p, [s.key]: parseFloat(e.target.value) }))}
//                       style={slSt} />
//                   </div>
//                 ))}
//                 <button onClick={() => setFilters({ ...DEFAULT_FILTERS })} style={{ ...smBtn, marginTop:"4px" }}>Reset all</button>
//               </div>
//             </div>
//           )}

//           {/* ── FILTERS ── */}
//           {activeTab === "filters" && (
//             <div>
//               <div style={secLabel}>Quick Filters</div>
//               <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
//                 {FILTER_PRESETS.map(p => {
//                   const active = JSON.stringify(filters) === JSON.stringify(p.f);
//                   return (
//                     <button key={p.name} onClick={() => setFilters({ ...p.f })} style={{
//                       background: active ? "#6366f1" : "#f8fafc",
//                       color: active ? "#fff" : "#374151",
//                       border: active ? "1px solid #6366f1" : "1px solid #e2e8f0",
//                       borderRadius:"8px", padding:"10px 6px",
//                       cursor:"pointer", fontWeight:600, fontSize:"13px",
//                       transition:"all 0.15s",
//                     }}>
//                       {p.name}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* ── CROP ── */}
//           {activeTab === "crop" && (
//             <div style={panel}>
//               <div style={secLabel}>Crop Image</div>
//               {isSvg && (
//                 <div style={{ background:"#fef9c3", border:"1px solid #fde68a", borderRadius:"8px", padding:"10px 12px", fontSize:"12px", color:"#92400e", marginBottom:"14px" }}>
//                   Crop exports a PNG. Switch to Adjust/Filters to edit the SVG card.
//                 </div>
//               )}
//               <p style={{ fontSize:"13px", color:"#64748b", lineHeight:"1.6", marginBottom:"14px" }}>
//                 Drag on the card canvas to select the area to keep, then click Apply.
//               </p>
//               {crop.w && crop.h ? (
//                 <div style={{ background:"#eff6ff", borderRadius:"6px", padding:"8px 12px", fontSize:"12px", color:"#1d4ed8", marginBottom:"10px" }}>
//                   {Math.abs(Math.round(crop.w))} × {Math.abs(Math.round(crop.h))} px
//                 </div>
//               ) : null}
//               <button onClick={applyCrop} disabled={!crop.w || !crop.h} style={{
//                 width:"100%", background: crop.w && crop.h ? "#6366f1" : "#e2e8f0",
//                 color:"#fff", border:"none", padding:"10px", borderRadius:"8px",
//                 cursor: crop.w && crop.h ? "pointer" : "not-allowed", fontWeight:700, marginBottom:"8px",
//               }}>Apply Crop</button>
//               <button onClick={() => setCrop({ active:false, x:0, y:0, w:0, h:0 })} style={{ width:"100%", background:"#f8fafc", color:"#64748b", border:"1px solid #e2e8f0", padding:"9px", borderRadius:"8px", cursor:"pointer" }}>
//                 Clear
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Bottom bar */}
//         <div style={{ padding:"16px", borderTop:"1px solid #e5e7eb", flexShrink:0, display:"flex", flexDirection:"column", gap:"8px" }}>
//           {isSvg && (
//             <button onClick={downloadSvg} style={{ ...dlBtn("#7c3aed"), width:"100%", padding:"12px", borderRadius:"10px", fontSize:"14px" }}>
//               ⬇ Save as SVG (vector)
//             </button>
//           )}
//           <button onClick={downloadPng} style={{ ...dlBtn("#3b82f6"), width:"100%", padding:"12px", borderRadius:"10px", fontSize:"14px" }}>
//             ⬇ Save as PNG
//           </button>
//           <button onClick={downloadOriginal} style={{ width:"100%", padding:"11px", borderRadius:"10px", fontSize:"13px", fontWeight:600, background:"#f8fafc", color:"#64748b", border:"1px solid #e2e8f0", cursor:"pointer" }}>
//             ⬇ Original file
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── shared micro styles ────────────────────────────────────────────────────────
// const centerSc  = { minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#0f172a" };
// const secLabel  = { fontWeight:700, fontSize:"11px", color:"#94a3b8", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"12px" };
// const lbl       = { fontSize:"12px", color:"#64748b", fontWeight:600 };
// const val       = { fontSize:"12px", color:"#6366f1", fontWeight:700 };
// const rowBetween= { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"4px" };
// const slSt      = { width:"100%", accentColor:"#6366f1", cursor:"pointer", marginBottom:"2px" };
// const smBtn     = { background:"#f1f5f9", color:"#374151", border:"1px solid #e2e8f0", padding:"7px 12px", borderRadius:"6px", cursor:"pointer", fontSize:"12px", fontWeight:600 };
// const dlBtn = (bg) => ({ background:bg, color:"#fff", border:"none", padding:"9px 16px", borderRadius:"8px", cursor:"pointer", fontWeight:700, fontSize:"13px", flex:1 });


import React, { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API = "http://localhost:5000";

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
  if (!photo) return "";
  if (photo.source === "local") return LOCAL_ASSETS[photo.filename] || "";
  return `${API}/uploads/${photo.filename}`;
}

function buildFilter(f) {
  return `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%) blur(${f.blur}px) sepia(${f.sepia}%) grayscale(${f.grayscale}%) hue-rotate(${f.hue}deg) invert(${f.invert}%)`;
}

const FILTER_PRESETS = [
  { name:"Normal",   f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
  { name:"Vivid",    f:{brightness:110,contrast:120,saturation:150,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
  { name:"Matte",    f:{brightness:105,contrast:90, saturation:80, blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
  { name:"B&W",      f:{brightness:100,contrast:110,saturation:100,blur:0,sepia:0, grayscale:100,hue:0,  invert:0  }},
  { name:"Sepia",    f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:80,grayscale:0,  hue:0,  invert:0  }},
  { name:"Cool",     f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:200,invert:0  }},
  { name:"Warm",     f:{brightness:105,contrast:100,saturation:110,blur:0,sepia:20,grayscale:0,  hue:10, invert:0  }},
  { name:"Dramatic", f:{brightness:90, contrast:150,saturation:120,blur:0,sepia:0, grayscale:0,  hue:0,  invert:0  }},
  { name:"Dreamy",   f:{brightness:115,contrast:85, saturation:90, blur:1,sepia:10,grayscale:0,  hue:0,  invert:0  }},
  { name:"Invert",   f:{brightness:100,contrast:100,saturation:100,blur:0,sepia:0, grayscale:0,  hue:0,  invert:100}},
];
const DEFAULT_FILTERS = FILTER_PRESETS[0].f;

// ── Parse SVG, extract text nodes with bounding info ─────────────────────────
async function loadSvgDoc(url) {
  const res = await fetch(url);
  const raw = await res.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(raw, "image/svg+xml");

  // Check for parse error
  const err = doc.querySelector("parsererror");
  if (err) throw new Error("SVG parse error");

  const collected = [];
  let counter = 0;

  const visit = (el) => {
    const tag = (el.tagName || "").toLowerCase().replace(/.*:/, ""); // strip namespace
    if (tag === "text" || tag === "tspan") {
      const childTextEls = Array.from(el.children).filter(c => {
        const ct = (c.tagName || "").toLowerCase().replace(/.*:/, "");
        return ct === "tspan" || ct === "text";
      });
      const directText = Array.from(el.childNodes)
        .filter(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
        .map(n => n.textContent)
        .join("");

      if (directText) {
        counter++;
        // Read style/attributes for font info
        const style    = el.getAttribute("style") || "";
        const fillAttr = el.getAttribute("fill") || "";
        const fontSize = el.getAttribute("font-size") ||
          (style.match(/font-size\s*:\s*([\d.]+)/) || [])[1] || "16";
        const fill     = fillAttr ||
          (style.match(/fill\s*:\s*([^;]+)/) || [])[1] || "#000000";
        const x = parseFloat(el.getAttribute("x") || el.getAttribute("cx") || "0");
        const y = parseFloat(el.getAttribute("y") || el.getAttribute("cy") || "0");

        collected.push({
          id: counter,
          value: directText,
          el,
          textNode: Array.from(el.childNodes).find(
            n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
          ),
          x, y,
          fontSize: parseFloat(fontSize) || 16,
          fill: /^#[0-9a-fA-F]{3,8}$/.test(fill.trim()) ? fill.trim() : "#000000",
        });
      }
      childTextEls.forEach(c => visit(c));
    } else {
      Array.from(el.children).forEach(c => visit(c));
    }
  };

  const svgEl = doc.querySelector("svg");
  if (!svgEl) throw new Error("No <svg> element found");
  Array.from(svgEl.children).forEach(c => visit(c));

  // Read viewBox/width/height for scaling
  const vb = svgEl.getAttribute("viewBox");
  let vbW = parseFloat(svgEl.getAttribute("width") || "800");
  let vbH = parseFloat(svgEl.getAttribute("height") || "600");
  if (vb) {
    const parts = vb.split(/[\s,]+/);
    if (parts.length === 4) { vbW = parseFloat(parts[2]); vbH = parseFloat(parts[3]); }
  }

  return { doc, textNodes: collected, vbW, vbH };
}

function serializeSvg(doc) {
  const svgEl = doc.querySelector("svg");
  return new XMLSerializer().serializeToString(svgEl || doc);
}
function svgToDataUrl(str) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
}

// ── Main component ────────────────────────────────────────────────────────────
export default function PhotoEditor() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const canvasRef  = useRef(null);
  const imgRef     = useRef(new Image());
  const svgWrapRef = useRef(null); // wraps the live SVG for inline editing

  const [photo,   setPhoto]   = useState(null);
  const [loading, setLoading] = useState(true);

  // SVG state
  const [svgDoc,     setSvgDoc]     = useState(null);
  const [svgTexts,   setSvgTexts]   = useState([]);   // [{id,value,el,textNode,x,y,fontSize,fill}]
  const [svgVb,      setSvgVb]      = useState({ w:800, h:600 });
  const [svgPreview, setSvgPreview] = useState("");   // data URL, also fed to canvas
  const [svgLoading, setSvgLoading] = useState(false);
  const [svgErr,     setSvgErr]     = useState("");

  // Inline editing: which text element is being edited on the card
  const [editingId,  setEditingId]  = useState(null); // id of svgTexts entry
  const [editValue,  setEditValue]  = useState("");
  const [hoverIdx,   setHoverIdx]   = useState(null);

  // Raster editor
  const [filters,    setFilters]    = useState({ ...DEFAULT_FILTERS });
  const [rotation,   setRotation]   = useState(0);
  const [flipH,      setFlipH]      = useState(false);
  const [flipV,      setFlipV]      = useState(false);
  const [activeTab,  setActiveTab]  = useState("adjust");
  const [crop,       setCrop]       = useState({ active:false, x:0, y:0, w:0, h:0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart,  setDragStart]  = useState(null);

  const isSvg = photo?.filename?.toLowerCase().endsWith(".svg");

  // ── Load photo ─────────────────────────────────────────────────────────────
  useEffect(() => {
    fetch(`${API}/api/gallery`)
      .then(r => r.json())
      .then(data => {
        const found = data.photos?.find(p => p.id === parseInt(id));
        setPhoto(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // ── Load SVG ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!photo || !photo.filename?.toLowerCase().endsWith(".svg")) return;
    setSvgLoading(true);
    setSvgErr("");
    loadSvgDoc(getImageUrl(photo))
      .then(({ doc, textNodes, vbW, vbH }) => {
        setSvgDoc(doc);
        setSvgTexts(textNodes);
        setSvgVb({ w: vbW, h: vbH });
        setSvgPreview(svgToDataUrl(serializeSvg(doc)));
        setSvgLoading(false);
      })
      .catch(e => { setSvgErr(e.message); setSvgLoading(false); });
  }, [photo]);

  // ── Canvas draw ────────────────────────────────────────────────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current.complete) return;
    const img = imgRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width  = img.naturalWidth  || 800;
    canvas.height = img.naturalHeight || 600;
    ctx.save();
    ctx.filter = buildFilter(filters);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();
    if (crop.active && crop.w && crop.h) {
      ctx.save();
      ctx.strokeStyle = "#3b82f6"; ctx.lineWidth = 3;
      ctx.setLineDash([8,4]);
      ctx.strokeRect(crop.x, crop.y, crop.w, crop.h);
      ctx.fillStyle = "rgba(59,130,246,0.1)";
      ctx.fillRect(crop.x, crop.y, crop.w, crop.h);
      ctx.restore();
    }
  }, [filters, rotation, flipH, flipV, crop]);

  useEffect(() => {
    if (!photo) return;
    const url = isSvg && svgPreview ? svgPreview : getImageUrl(photo);
    const img = imgRef.current;
    img.crossOrigin = "anonymous";
    img.onload = draw;
    img.src = url;
  }, [photo, draw, isSvg, svgPreview]);

  useEffect(() => { draw(); }, [draw]);

  // ── Inline SVG text editing ────────────────────────────────────────────────
  // When user clicks a text element on the SVG card, open inline editor
  const startEdit = (t) => {
    setEditingId(t.id);
    setEditValue(t.value);
  };

  const commitEdit = () => {
    if (editingId === null) return;
    const idx = svgTexts.findIndex(t => t.id === editingId);
    if (idx === -1) { setEditingId(null); return; }

    setSvgTexts(prev => {
      const next = [...prev];
      const entry = { ...next[idx], value: editValue };
      if (entry.textNode) {
        entry.textNode.textContent = editValue;
      } else if (entry.el) {
        entry.el.textContent = editValue;
      }
      next[idx] = entry;
      return next;
    });

    if (svgDoc) setSvgPreview(svgToDataUrl(serializeSvg(svgDoc)));
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  // ── Downloads ──────────────────────────────────────────────────────────────
  const downloadSvg = () => {
    if (!svgDoc) return;
    const blob = new Blob([serializeSvg(svgDoc)], { type:"image/svg+xml" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url;
    a.download = `edited-${photo.filename.replace(/\.[^/.]+$/, "")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPng = () => {
    draw();
    setTimeout(() => {
      const canvas = canvasRef.current;
      canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const a   = document.createElement("a");
        a.href = url;
        a.download = `edited-${photo.filename.replace(/\.[^/.]+$/, "")}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }, "image/png", 0.97);
    }, 80);
  };

  const downloadOriginal = () => {
    const a = document.createElement("a");
    a.href = getImageUrl(photo);
    a.download = `original-${photo.filename}`;
    a.click();
  };

  // ── Crop ───────────────────────────────────────────────────────────────────
  const canvasCoords = e => {
    const canvas = canvasRef.current;
    const rect   = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * canvas.width  / rect.width,
      y: (e.clientY - rect.top)  * canvas.height / rect.height,
    };
  };
  const onMouseDown = e => {
    if (activeTab !== "crop") return;
    const p = canvasCoords(e);
    setDragStart(p); setIsDragging(true);
    setCrop({ active:true, ...p, w:0, h:0 });
  };
  const onMouseMove = e => {
    if (!isDragging || !dragStart) return;
    const p = canvasCoords(e);
    setCrop(prev => ({ ...prev, w: p.x - dragStart.x, h: p.y - dragStart.y }));
  };
  const onMouseUp = () => setIsDragging(false);
  const applyCrop = () => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    const { x, y, w, h } = crop;
    if (!w || !h) return;
    const cx = w < 0 ? x + w : x, cy = h < 0 ? y + h : y;
    const cw = Math.abs(w), ch = Math.abs(h);
    const data = ctx.getImageData(cx, cy, cw, ch);
    canvas.width = cw; canvas.height = ch;
    ctx.putImageData(data, 0, 0);
    setCrop({ active:false, x:0, y:0, w:0, h:0 });
    setActiveTab("adjust");
  };

  const resetAll = () => {
    setFilters({ ...DEFAULT_FILTERS });
    setRotation(0); setFlipH(false); setFlipV(false);
    setCrop({ active:false, x:0, y:0, w:0, h:0 });
  };

  // ── Guards ─────────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={centerSc}>
      <div style={{ color:"#fff", fontSize:"18px" }}>Loading editor…</div>
    </div>
  );
  if (!photo) return (
    <div style={centerSc}>
      <span style={{ color:"#fff" }}>Photo not found. </span>
      <button onClick={() => navigate("/Gallery")} style={{ color:"#60a5fa", background:"none", border:"none", cursor:"pointer" }}>← Back</button>
    </div>
  );

  // ── Styles ─────────────────────────────────────────────────────────────────
  const tabs = [
    { key:"adjust",  label:"⚙ Adjust"  },
    { key:"filters", label:"🎨 Filters" },
    { key:"crop",    label:"✂ Crop"    },
  ];
  const tabSt = t => ({
    flex:1, padding:"12px 6px", border:"none", cursor:"pointer",
    fontWeight:700, fontSize:"12px", background:"transparent",
    borderBottom: activeTab === t ? "3px solid #6366f1" : "3px solid transparent",
    color: activeTab === t ? "#6366f1" : "#94a3b8",
    transition:"all 0.15s",
  });
  const panel = { background:"#f8fafc", borderRadius:"12px", padding:"16px", marginBottom:"12px", border:"1px solid #e2e8f0" };
  const sliders = [
    { label:"Brightness", key:"brightness", min:0, max:200, step:1 },
    { label:"Contrast",   key:"contrast",   min:0, max:200, step:1 },
    { label:"Saturation", key:"saturation", min:0, max:300, step:1 },
    { label:"Sepia",      key:"sepia",      min:0, max:100, step:1 },
    { label:"Grayscale",  key:"grayscale",  min:0, max:100, step:1 },
    { label:"Hue",        key:"hue",        min:0, max:360, step:1 },
    { label:"Blur",       key:"blur",       min:0, max:10,  step:0.1 },
    { label:"Invert",     key:"invert",     min:0, max:100, step:1 },
  ];

  // ── SVG interactive card ────────────────────────────────────────────────────
  // Renders the SVG inline so we can overlay clickable hit-areas on every
  // <text> element. When clicked, a positioned <input> appears right on top.
  const SvgCard = () => {
    if (svgLoading) return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"400px", color:"#94a3b8" }}>
        Parsing SVG…
      </div>
    );
    if (svgErr && !svgPreview) return (
      <div style={{ color:"#ef4444", padding:"20px", fontSize:"14px" }}>Could not load SVG: {svgErr}</div>
    );

    // Aspect ratio box based on SVG viewBox
    const aspectPadding = (svgVb.h / svgVb.w * 100).toFixed(2) + "%";

    return (
      <div style={{ width:"100%", maxWidth:"860px" }}>
        {/* Hint bar */}
        {svgTexts.length > 0 && (
          <div style={{
            display:"flex", alignItems:"center", gap:"8px",
            background:"#eff6ff", border:"1px solid #bfdbfe",
            borderRadius:"10px", padding:"10px 16px", marginBottom:"12px",
            fontSize:"13px", color:"#1d4ed8",
          }}>
            <span style={{ fontSize:"18px" }}>✏️</span>
            <span>Click any text on the card to edit it directly.</span>
          </div>
        )}

        {/* SVG container — aspect-ratio box so it scales responsively */}
        <div style={{
          position:"relative", width:"100%", paddingBottom: aspectPadding,
          background:"#f1f5f9", borderRadius:"14px",
          boxShadow:"0 8px 32px rgba(0,0,0,0.13)", overflow:"hidden",
        }} ref={svgWrapRef}>

          {/* The actual SVG image as background */}
          <img
            src={svgPreview}
            alt={photo.title}
            style={{
              position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"contain", borderRadius:"14px",
              filter: buildFilter(filters),
            }}
          />

          {/* Clickable hit-areas for every text element */}
          {svgTexts.map((t, idx) => {
            const isEditing = editingId === t.id;
            const isHover   = hoverIdx  === idx;

            // Scale the SVG coordinate to the container percentage
            const leftPct = (t.x / svgVb.w * 100).toFixed(2) + "%";
            const topPct  = ((t.y - t.fontSize) / svgVb.h * 100).toFixed(2) + "%";
            const wPct    = Math.min(80, ((svgVb.w - t.x) / svgVb.w * 100)).toFixed(2) + "%";
            const hPct    = ((t.fontSize * 1.5) / svgVb.h * 100).toFixed(2) + "%";

            return (
              <div
                key={t.id}
                style={{
                  position:"absolute",
                  left: leftPct,
                  top:  topPct,
                  width: wPct,
                  minHeight: hPct,
                  cursor: "text",
                  zIndex: 10,
                  borderRadius: "4px",
                  outline: isEditing
                    ? "2px solid #6366f1"
                    : isHover ? "2px dashed rgba(99,102,241,0.6)" : "2px dashed transparent",
                  transition:"outline 0.15s",
                  boxSizing:"border-box",
                }}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                onClick={() => !isEditing && startEdit(t)}
              >
                {isEditing ? (
                  // Inline editor — positioned exactly over the text
                  <div style={{ position:"relative", width:"100%" }}>
                    <textarea
                      autoFocus
                      value={editValue}
                      onChange={e => setEditValue(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); commitEdit(); }
                        if (e.key === "Escape") cancelEdit();
                      }}
                      onBlur={commitEdit}
                      style={{
                        width:"100%",
                        minHeight: Math.max(36, t.fontSize * 1.8) + "px",
                        background:"rgba(255,255,255,0.92)",
                        backdropFilter:"blur(4px)",
                        border:"none",
                        borderRadius:"6px",
                        padding:"4px 8px",
                        fontSize: Math.max(12, t.fontSize * 0.7) + "px",
                        color: t.fill || "#1e293b",
                        fontWeight:700,
                        resize:"none",
                        outline:"none",
                        boxSizing:"border-box",
                        lineHeight:1.3,
                        boxShadow:"0 2px 16px rgba(99,102,241,0.25)",
                        fontFamily:"inherit",
                      }}
                    />
                    {/* Tiny action bar below the input */}
                    <div style={{
                      position:"absolute", top:"100%", left:0,
                      display:"flex", gap:"6px", marginTop:"4px", zIndex:20,
                    }}>
                      <button
                        onMouseDown={e => { e.preventDefault(); commitEdit(); }}
                        style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:"5px", padding:"3px 10px", fontSize:"11px", cursor:"pointer", fontWeight:700, boxShadow:"0 2px 8px rgba(99,102,241,0.3)" }}
                      >✓ Save</button>
                      <button
                        onMouseDown={e => { e.preventDefault(); cancelEdit(); }}
                        style={{ background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0", borderRadius:"5px", padding:"3px 10px", fontSize:"11px", cursor:"pointer" }}
                      >✕ Cancel</button>
                    </div>
                  </div>
                ) : (
                  // Invisible hit area — show tooltip hint on hover
                  <div style={{
                    width:"100%", height:"100%", minHeight: hPct,
                    display:"flex", alignItems:"center",
                    opacity: isHover ? 1 : 0,
                    transition:"opacity 0.15s",
                  }}>
                    {isHover && (
                      <span style={{
                        background:"rgba(99,102,241,0.85)", color:"#fff",
                        fontSize:"10px", fontWeight:700, padding:"2px 7px",
                        borderRadius:"4px", whiteSpace:"nowrap",
                        pointerEvents:"none",
                      }}>
                        click to edit
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Empty state: no text elements found */}
          {svgTexts.length === 0 && !svgLoading && (
            <div style={{
              position:"absolute", bottom:"12px", left:"50%",
              transform:"translateX(-50%)",
              background:"rgba(0,0,0,0.55)", color:"#e2e8f0",
              borderRadius:"8px", padding:"8px 16px", fontSize:"12px",
              whiteSpace:"nowrap",
            }}>
              No editable text found in this SVG
            </div>
          )}
        </div>

        {/* Download buttons below the card */}
        <div style={{ display:"flex", gap:"10px", marginTop:"14px" }}>
          <button onClick={downloadSvg} style={dlBtn("#7c3aed")}>
            ⬇ Save as SVG
          </button>
          <button onClick={downloadPng} style={dlBtn("#3b82f6")}>
            ⬇ Save as PNG
          </button>
          <button onClick={downloadOriginal} style={{ ...dlBtn("#475569"), background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0" }}>
            ⬇ Original
          </button>
        </div>
      </div>
    );
  };

  // ── Non-SVG canvas card ────────────────────────────────────────────────────
  const CanvasCard = () => (
    <div style={{ width:"100%", maxWidth:"860px" }}>
      <div style={{ background:"#f8fafc", borderRadius:"16px", padding:"16px", boxShadow:"0 8px 32px rgba(0,0,0,0.10)" }}>
        <canvas
          ref={canvasRef}
          style={{ width:"100%", height:"auto", borderRadius:"10px", display:"block",
            cursor: activeTab === "crop" ? "crosshair" : "default" }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
        />
      </div>
      {activeTab === "crop" && (
        <div style={{ marginTop:"10px", background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:"8px", padding:"10px 14px", fontSize:"13px", color:"#1d4ed8" }}>
          Drag on the image to select crop area, then click <b>Apply Crop</b>
        </div>
      )}
      <div style={{ display:"flex", gap:"10px", marginTop:"14px" }}>
        <button onClick={downloadPng}      style={dlBtn("#3b82f6")}>⬇ Download PNG</button>
        <button onClick={downloadOriginal} style={{ ...dlBtn("#fff"), background:"#f1f5f9", color:"#475569", border:"1px solid #e2e8f0" }}>⬇ Original</button>
      </div>
    </div>
  );

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ display:"flex", minHeight:"100vh", background:"#f0f4f8", fontFamily:"Inter, system-ui, sans-serif" }}>

      {/* ── LEFT: card area ── */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", padding:"28px 24px", overflowY:"auto" }}>

        {/* Top bar */}
        <div style={{ width:"100%", maxWidth:"860px", display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px", flexWrap:"wrap", gap:"10px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
            <button onClick={() => navigate("/Gallery")} style={{ background:"#fff", color:"#374151", border:"1px solid #e5e7eb", padding:"8px 14px", borderRadius:"8px", cursor:"pointer", fontSize:"13px", fontWeight:600 }}>
              ← Gallery
            </button>
            <div>
              <div style={{ fontWeight:800, fontSize:"17px", color:"#1e293b" }}>{photo.title}</div>
              <div style={{ fontSize:"12px", color:"#64748b" }}>{isSvg ? "SVG Card — click text to edit" : "Photo Editor"}</div>
            </div>
          </div>
          <button onClick={resetAll} style={{ background:"#fff", color:"#374151", border:"1px solid #e5e7eb", padding:"8px 14px", borderRadius:"8px", cursor:"pointer", fontSize:"13px" }}>
            ↺ Reset
          </button>
        </div>

        {/* Card */}
        {isSvg ? SvgCard() : CanvasCard()}

        {/* For SVG: hidden canvas still used for PNG export */}
        {isSvg && (
          <canvas ref={canvasRef} style={{ display:"none" }}
            onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} />
        )}
      </div>

      {/* ── RIGHT: editor panel ── */}
      <div style={{ width:"320px", minWidth:"280px", background:"#fff", borderLeft:"1px solid #e5e7eb", display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:"-4px 0 20px rgba(0,0,0,0.04)" }}>

        {/* Tabs */}
        <div style={{ display:"flex", borderBottom:"1px solid #e5e7eb", background:"#fafafa", flexShrink:0 }}>
          {tabs.map(t => (
            <button key={t.key} style={tabSt(t.key)} onClick={() => setActiveTab(t.key)}>{t.label}</button>
          ))}
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"16px" }}>

          {/* ── ADJUST ── */}
          {activeTab === "adjust" && (
            <div>
              <div style={panel}>
                <div style={secLabel}>Transform</div>
                <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"12px" }}>
                  <button onClick={() => setRotation(r => r - 90)} style={smBtn}>↺ 90°</button>
                  <button onClick={() => setRotation(r => r + 90)} style={smBtn}>↻ 90°</button>
                  <button onClick={() => setFlipH(v => !v)} style={{ ...smBtn, background: flipH ? "#6366f1" : "#f1f5f9", color: flipH ? "#fff" : "#374151" }}>↔ H</button>
                  <button onClick={() => setFlipV(v => !v)} style={{ ...smBtn, background: flipV ? "#6366f1" : "#f1f5f9", color: flipV ? "#fff" : "#374151" }}>↕ V</button>
                </div>
                <div style={rowBetween}>
                  <label style={lbl}>Rotation</label>
                  <span style={val}>{rotation}°</span>
                </div>
                <input type="range" min="-180" max="180" value={rotation}
                  onChange={e => setRotation(parseInt(e.target.value))} style={slSt} />
              </div>

              <div style={panel}>
                <div style={secLabel}>Adjustments</div>
                {sliders.map(s => (
                  <div key={s.key} style={{ marginBottom:"12px" }}>
                    <div style={rowBetween}>
                      <label style={lbl}>{s.label}</label>
                      <span style={val}>{filters[s.key]}</span>
                    </div>
                    <input type="range" min={s.min} max={s.max} step={s.step} value={filters[s.key]}
                      onChange={e => setFilters(p => ({ ...p, [s.key]: parseFloat(e.target.value) }))}
                      style={slSt} />
                  </div>
                ))}
                <button onClick={() => setFilters({ ...DEFAULT_FILTERS })} style={{ ...smBtn, marginTop:"4px" }}>Reset all</button>
              </div>
            </div>
          )}

          {/* ── FILTERS ── */}
          {activeTab === "filters" && (
            <div>
              <div style={secLabel}>Quick Filters</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
                {FILTER_PRESETS.map(p => {
                  const active = JSON.stringify(filters) === JSON.stringify(p.f);
                  return (
                    <button key={p.name} onClick={() => setFilters({ ...p.f })} style={{
                      background: active ? "#6366f1" : "#f8fafc",
                      color: active ? "#fff" : "#374151",
                      border: active ? "1px solid #6366f1" : "1px solid #e2e8f0",
                      borderRadius:"8px", padding:"10px 6px",
                      cursor:"pointer", fontWeight:600, fontSize:"13px",
                      transition:"all 0.15s",
                    }}>
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CROP ── */}
          {activeTab === "crop" && (
            <div style={panel}>
              <div style={secLabel}>Crop Image</div>
              {isSvg && (
                <div style={{ background:"#fef9c3", border:"1px solid #fde68a", borderRadius:"8px", padding:"10px 12px", fontSize:"12px", color:"#92400e", marginBottom:"14px" }}>
                  Crop exports a PNG. Switch to Adjust/Filters to edit the SVG card.
                </div>
              )}
              <p style={{ fontSize:"13px", color:"#64748b", lineHeight:"1.6", marginBottom:"14px" }}>
                Drag on the card canvas to select the area to keep, then click Apply.
              </p>
              {crop.w && crop.h ? (
                <div style={{ background:"#eff6ff", borderRadius:"6px", padding:"8px 12px", fontSize:"12px", color:"#1d4ed8", marginBottom:"10px" }}>
                  {Math.abs(Math.round(crop.w))} × {Math.abs(Math.round(crop.h))} px
                </div>
              ) : null}
              <button onClick={applyCrop} disabled={!crop.w || !crop.h} style={{
                width:"100%", background: crop.w && crop.h ? "#6366f1" : "#e2e8f0",
                color:"#fff", border:"none", padding:"10px", borderRadius:"8px",
                cursor: crop.w && crop.h ? "pointer" : "not-allowed", fontWeight:700, marginBottom:"8px",
              }}>Apply Crop</button>
              <button onClick={() => setCrop({ active:false, x:0, y:0, w:0, h:0 })} style={{ width:"100%", background:"#f8fafc", color:"#64748b", border:"1px solid #e2e8f0", padding:"9px", borderRadius:"8px", cursor:"pointer" }}>
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div style={{ padding:"16px", borderTop:"1px solid #e5e7eb", flexShrink:0, display:"flex", flexDirection:"column", gap:"8px" }}>
          {isSvg && (
            <button onClick={downloadSvg} style={{ ...dlBtn("#7c3aed"), width:"100%", padding:"12px", borderRadius:"10px", fontSize:"14px" }}>
              ⬇ Save as SVG (vector)
            </button>
          )}
          <button onClick={downloadPng} style={{ ...dlBtn("#3b82f6"), width:"100%", padding:"12px", borderRadius:"10px", fontSize:"14px" }}>
            ⬇ Save as PNG
          </button>
          <button onClick={downloadOriginal} style={{ width:"100%", padding:"11px", borderRadius:"10px", fontSize:"13px", fontWeight:600, background:"#f8fafc", color:"#64748b", border:"1px solid #e2e8f0", cursor:"pointer" }}>
            ⬇ Original file
          </button>
        </div>
      </div>
    </div>
  );
}

// ── shared micro styles ────────────────────────────────────────────────────────
const centerSc  = { minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#0f172a" };
const secLabel  = { fontWeight:700, fontSize:"11px", color:"#94a3b8", textTransform:"uppercase", letterSpacing:"1px", marginBottom:"12px" };
const lbl       = { fontSize:"12px", color:"#64748b", fontWeight:600 };
const val       = { fontSize:"12px", color:"#6366f1", fontWeight:700 };
const rowBetween= { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"4px" };
const slSt      = { width:"100%", accentColor:"#6366f1", cursor:"pointer", marginBottom:"2px" };
const smBtn     = { background:"#f1f5f9", color:"#374151", border:"1px solid #e2e8f0", padding:"7px 12px", borderRadius:"6px", cursor:"pointer", fontSize:"12px", fontWeight:600 };
const dlBtn = (bg) => ({ background:bg, color:"#fff", border:"none", padding:"9px 16px", borderRadius:"8px", cursor:"pointer", fontWeight:700, fontSize:"13px", flex:1 });