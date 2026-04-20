// ════════════════════════════════════════════════════════════════════
// src/pages/Accueil.jsx
// ════════════════════════════════════════════════════════════════════
import { Card } from "../components/ui/Card";
import { Btn  } from "../components/ui/Btn";

export const Accueil = ({ setPage }) => {
  const stats = [
    { v: 10,   l: "Zones actives",     c: "#1a6bbf", i: "📍" },
    { v: 3,    l: "Zones critiques",   c: "#e53935", i: "🔴" },
    { v: 5,    l: "Régions couvertes", c: "#27ae60", i: "🗺️" },
    { v: "40%",l: "Taux d'alerte",    c: "#9b59b6", i: "⚠️" },
  ];
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg,#0d3b6e,#1a6bbf,#27ae60)",
        borderRadius: 20, padding: "50px 40px", marginBottom: 30,
        position: "relative", overflow: "hidden"
      }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ position:"absolute", bottom:-30, right:80, width:120, height:120, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.7)", marginBottom:8 }}>🌍 Système d'Aide à la Décision Géospatiale</div>
        <h1 style={{ color:"#fff", fontSize:32, fontWeight:800, marginBottom:12, lineHeight:1.2 }}>
          GéoDecision<br/><span style={{ color:"#a8d8a8" }}>Madagascar</span>
        </h1>
        <p style={{ color:"rgba(255,255,255,0.75)", maxWidth:480, lineHeight:1.6, marginBottom:24, fontSize:14 }}>
          Plateforme de surveillance et d'analyse des zones géographiques à risque du territoire malgache. Jakarta EE 10 + WildFly 27.
        </p>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <Btn onClick={() => setPage("dashboard")} style={{ background:"#fff", color:"#0d3b6e" }}>📊 Tableau de bord</Btn>
          <Btn onClick={() => setPage("carte")} variant="outlined" color="#fff">🗺️ Voir la carte</Btn>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:16, marginBottom:30 }}>
        {stats.map((s, i) => (
          <Card key={i}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:11, color:"#888", fontWeight:600, marginBottom:6 }}>{s.l}</div>
                <div style={{ fontSize:32, fontWeight:800, color:s.c }}>{s.v}</div>
              </div>
              <div style={{ width:44, height:44, borderRadius:12, background:s.c+"22", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{s.i}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Features */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
        {[
          { icon:"📍", title:"Gestion des Zones",     desc:"Créer, modifier et surveiller les zones géographiques de Madagascar", page:"zones",     color:"#1a6bbf" },
          { icon:"🗺️", title:"Régions",               desc:"Gérer les régions administratives et leurs données démographiques",  page:"regions",   color:"#27ae60" },
          { icon:"🚨", title:"Alertes en temps réel", desc:"Visualiser les zones en situation critique nécessitant une intervention", page:"dashboard", color:"#e53935" },
          { icon:"📊", title:"Rapports & Analyses",   desc:"Tableaux de bord avec graphiques et statistiques du territoire",     page:"dashboard", color:"#9b59b6" },
        ].map((f, i) => (
          <Card key={i} onClick={() => setPage(f.page)} style={{ cursor:"pointer" }}>
            <div style={{ width:48, height:48, borderRadius:14, background:f.color+"22", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, marginBottom:14 }}>{f.icon}</div>
            <div style={{ fontWeight:700, marginBottom:6 }}>{f.title}</div>
            <div style={{ fontSize:12, color:"#888", lineHeight:1.5 }}>{f.desc}</div>
            <div style={{ marginTop:12, color:f.color, fontSize:12, fontWeight:600 }}>Explorer →</div>
          </Card>
        ))}
      </div>
    </div>
  );
};