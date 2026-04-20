// ════════════════════════════════════════════════════════════════════
// src/pages/DecisionsPage.jsx
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card  } from "../components/ui/Card";
import { Btn   } from "../components/ui/Btn";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { COLORS, ZONES_DATA } from "../data/mockData";

export const DecisionsPage = () => {
  const { dark } = useTheme();
  const [form,        setForm]        = useState({ nom:"", lat:"", lon:"", type:"URBAIN", risque:"MOYEN", desc:"" });
  const [result,      setResult]      = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showDrop,    setShowDrop]    = useState(false);

  // ── Frappe dans le champ nom ──────────────────────────────────────
  const handleNomChange = (val) => {
    setForm(p => ({ ...p, nom: val, lat:"", lon:"", type:"URBAIN", risque:"MOYEN" }));

    if (!val.trim()) { setSuggestions([]); setShowDrop(false); return; }

    const found = ZONES_DATA.filter(z =>
      z.nom.toLowerCase().includes(val.toLowerCase())
    );
    setSuggestions(found);
    setShowDrop(found.length > 0);
  };

  // ── Sélection d'une suggestion → autofill ────────────────────────
  const selectZone = (z) => {
    setForm({
      nom:    z.nom,
      lat:    z.lat.toString(),
      lon:    z.lon.toString(),
      type:   z.type?.toUpperCase() || "URBAIN",
      risque: z.risque,
      desc:   z.desc || "",
    });
    setSuggestions([]);
    setShowDrop(false);
  };

  // ── Analyse ───────────────────────────────────────────────────────
  const analyser = () => {
    if (!form.nom || !form.risque) return;
    const msgs = {
      CRITIQUE:`🔴 ALERTE CRITIQUE — Intervention immédiate requise en zone [${form.nom}]. Mobiliser toutes les équipes d'urgence !`,
      ELEVE:   `🟠 ALERTE ÉLEVÉE — Intervention urgente en zone [${form.nom}]. Envoyer une équipe dans les 24h.`,
      MOYEN:   `🟡 SURVEILLANCE RENFORCÉE — Zone [${form.nom}]. Augmenter la fréquence des contrôles.`,
      FAIBLE:  `🟢 ZONE SOUS CONTRÔLE — [${form.nom}]. Maintenir la surveillance habituelle.`,
    };
    const scores = { CRITIQUE:100, ELEVE:75, MOYEN:50, FAIBLE:25 };
    setResult({
      zone:     form.nom,
      type:     form.type,
      risque:   form.risque,
      score:    scores[form.risque],
      decision: msgs[form.risque],
      coords:   `${form.lat}, ${form.lon}`,
    });
  };

  const isRecognized = !!ZONES_DATA.find(z => z.nom === form.nom);

  return (
    <div>
      <h2 style={{ fontSize:22, fontWeight:800, marginBottom:20 }}>⚡ Moteur de Décision</h2>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <Card>
          <div style={{ fontWeight:700, marginBottom:16 }}>Analyser une zone</div>

          {/* ── Champ Nom avec dropdown ── */}
          <div style={{ position:"relative", marginBottom:12 }}>
            <label style={{ fontSize:12, fontWeight:600, color:dark?"#aaa":"#555", display:"block", marginBottom:4 }}>
              Nom de la zone
            </label>
            <input
              value={form.nom}
              onChange={e => handleNomChange(e.target.value)}
              onBlur={() => setTimeout(() => setShowDrop(false), 150)}
              onFocus={() => suggestions.length > 0 && setShowDrop(true)}
              placeholder="Ex : Toamasina…"
              style={{
                width:"100%", padding:"8px 12px", borderRadius:8, fontSize:13,
                border:`1px solid ${isRecognized ? "#43a047" : dark?"#2a3a4a":"#dde3ea"}`,
                background: dark?"#0d1b2a":"#fff",
                color: dark?"#eee":"#222",
                boxSizing:"border-box", outline:"none",
              }}
            />

            {/* Badge zone reconnue */}
            {isRecognized && (
              <span style={{
                position:"absolute", right:10, top:30,
                fontSize:10, color:"#43a047", fontWeight:700
              }}>✅ reconnue</span>
            )}

            {/* Dropdown */}
            {showDrop && (
              <div style={{
                position:"absolute", top:"100%", left:0, right:0, zIndex:50,
                background: dark?"#1a2a3a":"#fff",
                border:`1px solid ${dark?"#2a3a4a":"#dde3ea"}`,
                borderRadius:8, boxShadow:"0 4px 16px #0002",
                maxHeight:200, overflowY:"auto", marginTop:2,
              }}>
                {suggestions.map(z => (
                  <div
                    key={z.id}
                    onMouseDown={() => selectZone(z)}
                    style={{
                      padding:"9px 12px", cursor:"pointer", fontSize:12,
                      borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`,
                      display:"flex", justifyContent:"space-between", alignItems:"center",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = dark?"#243444":"#f4f6f9"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    {/* Infos zone */}
                    <div>
                      <span style={{ fontWeight:700 }}>{z.nom}</span>
                      <span style={{ color:"#888", marginLeft:6, fontSize:11 }}>{z.region}</span>
                      <div style={{ color:"#aaa", fontSize:10, marginTop:1 }}>
                        📍 {z.lat}, {z.lon} &nbsp;|&nbsp; {z.type}
                      </div>
                    </div>
                    {/* Badge risque */}
                    <span style={{
                      background:COLORS[z.risque]+"22", color:COLORS[z.risque],
                      border:`1px solid ${COLORS[z.risque]}55`,
                      borderRadius:10, padding:"2px 8px", fontSize:10, fontWeight:700,
                      whiteSpace:"nowrap",
                    }}>{z.risque}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Champs remplis automatiquement ── */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Input label="Latitude"  type="number" value={form.lat} onChange={v => setForm(p=>({...p,lat:v}))} />
            <Input label="Longitude" type="number" value={form.lon} onChange={v => setForm(p=>({...p,lon:v}))} />
          </div>
          <Input label="Type"             value={form.type}   onChange={v => setForm(p=>({...p,type:v}))}   options={["URBAIN","RURAL","COTIER","FORET","MONTAGNE","AGRICOLE"]} />
          <Input label="Niveau de risque" value={form.risque} onChange={v => setForm(p=>({...p,risque:v}))} options={["FAIBLE","MOYEN","ELEVE","CRITIQUE"]} />

          <Btn onClick={analyser} style={{ width:"100%", marginTop:10 }}>⚡ Analyser</Btn>
        </Card>

        {/* ── Résultat ── */}
        <div>
          {result ? (
            <Card style={{ borderColor:COLORS[result.risque]+"66" }}>
              <div style={{ fontWeight:700, marginBottom:16, fontSize:15 }}>Résultat de l'analyse</div>
              <div style={{ textAlign:"center", marginBottom:20 }}>
                <div style={{
                  width:100, height:100, borderRadius:"50%",
                  border:`6px solid ${COLORS[result.risque]}`,
                  display:"flex", flexDirection:"column", alignItems:"center",
                  justifyContent:"center", margin:"0 auto 10px"
                }}>
                  <div style={{ fontSize:28, fontWeight:800, color:COLORS[result.risque] }}>{result.score}</div>
                  <div style={{ fontSize:10, color:"#888" }}>score</div>
                </div>
                <Badge label={result.risque} color={COLORS[result.risque]} />
              </div>
              <div style={{
                padding:"14px 16px", borderRadius:12, marginBottom:14,
                background:COLORS[result.risque]+"18", border:`1px solid ${COLORS[result.risque]}44`,
                fontSize:13, lineHeight:1.6, fontWeight:600, color:COLORS[result.risque]
              }}>{result.decision}</div>
              {[["Zone",result.zone],["Type",result.type],["Coordonnées",result.coords]].map(([k,v]) => (
                <div key={k} style={{
                  display:"flex", justifyContent:"space-between",
                  padding:"6px 0", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`, fontSize:12
                }}>
                  <span style={{ color:"#888" }}>{k}</span>
                  <span style={{ fontWeight:600 }}>{v}</span>
                </div>
              ))}
            </Card>
          ) : (
            <Card style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:300 }}>
              <div style={{ fontSize:48, marginBottom:16 }}>⚡</div>
              <div style={{ fontWeight:700, marginBottom:8 }}>Aucune analyse</div>
              <div style={{ fontSize:12, color:"#888", textAlign:"center" }}>Remplissez le formulaire et cliquez sur Analyser</div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};