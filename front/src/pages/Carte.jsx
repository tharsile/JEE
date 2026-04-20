import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card  } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ZONES_DATA, COLORS, TYPE_ICONS } from "../data/mockData";

// ── Couleurs de risque (utilise COLORS de mockData OU redéfinit localement)
const COLORS_RISK = COLORS; // ← pointe vers l'import, pas de redéclaration

// Palette neutre pour les régions sans zone de risque
const REGION_PALETTE = [
  "#b3e5fc","#c8e6c9","#fff9c4","#f8bbd0","#e1bee7","#ffe0b2",
  "#b2dfdb","#f0f4c3","#fce4ec","#e8eaf6","#dcedc8","#fff3e0",
  "#e3f2fd","#fbe9e7","#e8f5e9","#f3e5f5","#e0f7fa","#fff8e1",
  "#fafafa","#efebe9","#e0f2f1","#fce4ec",
];

const W = 460, H = 620;
const LON_MIN = 42.8, LON_MAX = 51.2;
const LAT_MIN = -26.5, LAT_MAX = -11.3;

const toX = lon => ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * W;
const toY = lat => ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * H;

function ringToPath(ring) {
  if (!ring || ring.length < 2) return "";
  return "M " + ring.map(([lo,la]) => `${toX(lo).toFixed(1)},${toY(la).toFixed(1)}`).join(" L ") + " Z";
}

function geomToPaths(geom) {
  if (!geom) return [];
  if (geom.type === "Polygon")      return [geom.coordinates.map(ringToPath).join(" ")];
  if (geom.type === "MultiPolygon") return geom.coordinates.map(poly => poly.map(ringToPath).join(" "));
  return [];
}

function ringCentroid(ring) {
  let x=0, y=0;
  ring.forEach(([lo,la]) => { x+=lo; y+=la; });
  return [x/ring.length, y/ring.length];
}

// ── Composant principal ────────────────────────────────────────────
export const Carte = () => {
  const { dark } = useTheme();
  const [geojson, setGeojson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [sel,     setSel]     = useState(null);
  const [filt,    setFilt]    = useState("TOUS");
  const [hovReg,  setHovReg]  = useState(null);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson")
      .then(r => r.json())
      .then(data => {
        const mdg = { ...data, features: data.features.filter(f =>
          f.properties.admin === "Madagascar" || f.properties.iso_a2 === "MG"
        )};
        setGeojson(mdg);
        setLoading(false);
      })
      .catch(() => {
        fetch("https://raw.githubusercontent.com/datasets/geo-ne-admin1/main/data/admin1.geojson")
          .then(r => r.json())
          .then(data => {
            const mdg = { ...data, features: data.features.filter(f =>
              f.properties.admin === "Madagascar" || f.properties.iso_a2 === "MG" ||
              f.properties.country === "Madagascar"
            )};
            setGeojson(mdg);
            setLoading(false);
          })
          .catch(() => { setError("Impossible de charger le GeoJSON"); setLoading(false); });
      });
  }, []);

  const zones = filt === "TOUS" ? ZONES_DATA : ZONES_DATA.filter(z => z.risque === filt);

  const riskByRegion = {};
  ZONES_DATA.forEach(z => {
    const order = ["CRITIQUE","ELEVE","MOYEN","FAIBLE"];
    if (!riskByRegion[z.region] || order.indexOf(z.risque) < order.indexOf(riskByRegion[z.region])) {
      riskByRegion[z.region] = z.risque;
    }
  });

  const riskColorForRegion = name => {
    const key = Object.keys(riskByRegion).find(k =>
      name && (name.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(name.toLowerCase()))
    );
    return key ? COLORS_RISK[riskByRegion[key]] : null;
  };

  return (
    <div style={{ fontFamily:"Inter,sans-serif", background: dark?"#0d1b2a":"#f0f4f8", minHeight:"100vh", padding:16 }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
        <h2 style={{ margin:0, fontSize:18, fontWeight:800 }}>🗺️ Carte des Zones — Madagascar</h2>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {["TOUS","CRITIQUE","ELEVE","MOYEN","FAIBLE"].map(n => (
            <button key={n} onClick={() => setFilt(n)} style={{
              padding:"4px 11px", borderRadius:20, border:"none",
              background: filt===n ? (n==="TOUS"?"#1a6bbf":COLORS_RISK[n]) : (dark?"#1e2a3a":"#dde3ea"),
              color: filt===n ? "#fff" : dark?"#aaa":"#555",
              fontWeight:700, cursor:"pointer", fontSize:11
            }}>{n}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 285px", gap:12 }}>
        <Card style={{ padding:0, overflow:"hidden", position:"relative" }}>
          {loading && (
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center",
              justifyContent:"center", background:"#e8f4fb", zIndex:10, flexDirection:"column", gap:12 }}>
              <div style={{ width:40, height:40, border:"4px solid #a0c8e8", borderTopColor:"#1a6bbf",
                borderRadius:"50%", animation:"spin 1s linear infinite" }}/>
              <span style={{ color:"#1a6bbf", fontWeight:600 }}>Chargement du fond de carte…</span>
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            </div>
          )}
          {error && (
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center",
              justifyContent:"center", background:"#fff0f0", color:"#c00", fontWeight:600, zIndex:10 }}>
              ⚠️ {error}
            </div>
          )}

          <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background:"#b3d9f0", display:"block" }}>
            <defs>
              <pattern id="ocean" patternUnits="userSpaceOnUse" width="24" height="24">
                <rect width="24" height="24" fill="#a8d5f0"/>
                <line x1="0" y1="12" x2="24" y2="12" stroke="#90c4e0" strokeWidth="0.5" opacity="0.5"/>
              </pattern>
              <filter id="shadow">
                <feDropShadow dx="3" dy="4" stdDeviation="4" floodColor="#00000035"/>
              </filter>
            </defs>

            <rect width={W} height={H} fill="url(#ocean)"/>

            {/* Graticule */}
            {[44,46,48,50].map(lon => (
              <line key={lon} x1={toX(lon)} y1={0} x2={toX(lon)} y2={H} stroke="#fff" strokeWidth={0.5} opacity={0.3} strokeDasharray="4,5"/>
            ))}
            {[-14,-16,-18,-20,-22,-24].map(lat => (
              <line key={lat} x1={0} y1={toY(lat)} x2={W} y2={toY(lat)} stroke="#fff" strokeWidth={0.5} opacity={0.3} strokeDasharray="4,5"/>
            ))}
            {[44,46,48,50].map(lon => (
              <text key={lon} x={toX(lon)} y={11} textAnchor="middle" fontSize={8} fill="#4a80a0">{lon}°E</text>
            ))}
            {[-14,-18,-22].map(lat => (
              <text key={lat} x={3} y={toY(lat)-2} fontSize={8} fill="#4a80a0">{Math.abs(lat)}°S</text>
            ))}

            {/* Régions GeoJSON */}
            {geojson && geojson.features.map((feat, i) => {
              const name = feat.properties.name || feat.properties.NAME || feat.properties.shapeName || "";
              const paths = geomToPaths(feat.geometry);
              const riskColor = riskColorForRegion(name);
              const fillColor = riskColor ? riskColor+"55" : REGION_PALETTE[i % REGION_PALETTE.length]+"cc";
              const isHov = hovReg === i;
              return paths.map((d, j) => (
                <path key={`${i}-${j}`} d={d} fill={fillColor}
                  stroke={isHov?"#1a3a6a":"#7aaa6a"} strokeWidth={isHov?1.8:0.9}
                  style={{ transition:"all .15s", filter:isHov?"brightness(0.92)":"none", cursor:"pointer" }}
                  onMouseEnter={() => setHovReg(i)} onMouseLeave={() => setHovReg(null)}/>
              ));
            })}

            {/* Labels régions */}
            {geojson && geojson.features.map((feat, i) => {
              const name = feat.properties.name || feat.properties.NAME || feat.properties.shapeName || "";
              if (!feat.geometry) return null;
              const coords = feat.geometry.type === "Polygon"
                ? feat.geometry.coordinates[0]
                : feat.geometry.coordinates[0]?.[0] || [];
              if (!coords.length) return null;
              const [clon, clat] = ringCentroid(coords);
              const short = name.replace("Atsimo-","At.").replace("Andrefana","Andr.").replace("Amoron'i Mania","Am.Mania");
              return (
                <text key={i} x={toX(clon)} y={toY(clat)} textAnchor="middle"
                  fontSize={7} fill="#1a3020" fontWeight={700} opacity={0.8}
                  style={{ paintOrder:"stroke", stroke:"#ffffffaa", strokeWidth:2.5, pointerEvents:"none" }}>
                  {short}
                </text>
              );
            })}

            {/* Points de zones */}
            {zones.map(z => {
              const cx = toX(z.lon), cy = toY(z.lat);
              const c  = COLORS_RISK[z.risque];
              const on = sel?.id === z.id;
              return (
                <g key={z.id} onClick={() => setSel(on ? null : z)} style={{ cursor:"pointer" }}>
                  {(z.risque==="CRITIQUE"||z.risque==="ELEVE") && (
                    <circle cx={cx} cy={cy} r={on?20:13} fill="none" stroke={c} strokeWidth={1.5} opacity={0.35}>
                      <animate attributeName="r"       values={on?"20;28;20":"13;19;13"} dur="2s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" values="0.35;0.05;0.35"           dur="2s" repeatCount="indefinite"/>
                    </circle>
                  )}
                  <circle cx={cx} cy={cy} r={on?10:6.5} fill={c} opacity={0.95} stroke="#fff" strokeWidth={on?2.5:1.5}/>
                  <text x={cx} y={cy-11} textAnchor="middle" fontSize={8.5} fontWeight={700}
                    style={{ paintOrder:"stroke", stroke:"#ffffffdd", strokeWidth:3, fill:"#111" }}>
                    {z.nom}
                  </text>
                </g>
              );
            })}

            {/* Rose des vents */}
            <g transform={`translate(${W-32},32)`}>
              <circle cx={0} cy={0} r={16} fill="#ffffffbb" stroke="#8ab0c8" strokeWidth={0.8}/>
              <text x={0} y={-5}  textAnchor="middle" fontSize={10} fill="#1a4a7a" fontWeight={900}>N</text>
              <text x={0} y={13}  textAnchor="middle" fontSize={7}  fill="#556">S</text>
              <text x={-11} y={4} textAnchor="middle" fontSize={7}  fill="#556">O</text>
              <text x={11}  y={4} textAnchor="middle" fontSize={7}  fill="#556">E</text>
            </g>

            {/* Légende risques */}
            <g transform={`translate(6,${H-90})`}>
              <rect x={-3} y={-14} width={78} height={90} rx={6} fill="#ffffffd0" stroke="#ccc" strokeWidth={0.6}/>
              <text x={35} y={-4} textAnchor="middle" fontSize={8} fill="#444" fontWeight={700}>Risque</text>
              {["CRITIQUE","ELEVE","MOYEN","FAIBLE"].map((n,i) => (
                <g key={n} transform={`translate(0,${i*18+4})`}>
                  <circle cx={7} cy={4} r={5} fill={COLORS_RISK[n]}/>
                  <text x={17} y={8} fontSize={9} fill="#333" fontWeight={600}>{n}</text>
                </g>
              ))}
            </g>

            {/* Échelle */}
            <g transform={`translate(${W/2-30},${H-8})`}>
              <line x1={0} y1={0} x2={55} y2={0} stroke="#446" strokeWidth={2}/>
              <line x1={0} y1={-4} x2={0} y2={3} stroke="#446" strokeWidth={1.5}/>
              <line x1={55} y1={-4} x2={55} y2={3} stroke="#446" strokeWidth={1.5}/>
              <text x={27} y={-5} textAnchor="middle" fontSize={8} fill="#446">~250 km</text>
            </g>
          </svg>
        </Card>

        {/* Panneau latéral */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <Card>
            <div style={{ fontWeight:700, marginBottom:10, fontSize:13 }}>📋 Zones ({zones.length})</div>
            <div style={{ maxHeight:390, overflowY:"auto" }}>
              {zones.map(z => (
                <div key={z.id} onClick={() => setSel(sel?.id===z.id ? null : z)} style={{
                  padding:"8px 10px", borderRadius:9, marginBottom:5,
                  background: sel?.id===z.id ? COLORS_RISK[z.risque]+"18" : dark?"#0d1b2a":"#f4f6f9",
                  border:`1px solid ${sel?.id===z.id ? COLORS_RISK[z.risque]+"55" : dark?"#2a3a4a":"#e5e9ef"}`,
                  cursor:"pointer", transition:"all .2s"
                }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontSize:11, fontWeight:600 }}>{TYPE_ICONS[z.type]} {z.nom}</span>
                    <Badge label={z.risque} color={COLORS_RISK[z.risque]}/>
                  </div>
                  <div style={{ fontSize:10, color:"#888", marginTop:2 }}>{z.region}</div>
                </div>
              ))}
            </div>
          </Card>

          {sel && (
            <Card style={{ borderColor:COLORS_RISK[sel.risque]+"66" }}>
              <div style={{ fontWeight:700, marginBottom:8, fontSize:13 }}>{TYPE_ICONS[sel.type]} {sel.nom}</div>
              {[["Région",sel.region],["Type",sel.type],["Lat",sel.lat.toFixed(4)+"°"],["Lon",sel.lon.toFixed(4)+"°"],["Info",sel.desc]].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", borderBottom:"1px solid #f0f0f0", fontSize:11 }}>
                  <span style={{ color:"#888" }}>{k}</span>
                  <span style={{ fontWeight:600, maxWidth:150, textAlign:"right" }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop:8 }}><Badge label={sel.risque} color={COLORS_RISK[sel.risque]}/></div>
            </Card>
          )}

          <Card style={{ padding:"10px 14px" }}>
            <div style={{ fontWeight:700, marginBottom:6, fontSize:12 }}>Types de risque</div>
            {Object.entries(TYPE_ICONS).map(([k,v]) => (
              <div key={k} style={{ fontSize:11, padding:"2px 0", display:"flex", gap:6 }}>
                <span>{v}</span><span style={{ color:"#555" }}>{k}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};