// ════════════════════════════════════════════════════════════════════
// src/components/layout/NotificationPanel.jsx
// ════════════════════════════════════════════════════════════════════
import { useTheme } from "../../context/ThemeContext";

const NOTIFS = [
  { id:1, type:"CRITIQUE", msg:"Zone Taolagnaro en alerte critique",       time:"il y a 2 min",  lu:false },
  { id:2, type:"ELEVE",    msg:"Port de Toamasina : niveau élevé détecté", time:"il y a 15 min", lu:false },
  { id:3, type:"INFO",     msg:"Rapport hebdomadaire disponible",           time:"il y a 1h",     lu:true  },
  { id:4, type:"MOYEN",    msg:"Zone agricole Fianarantsoa surveillée",     time:"il y a 2h",     lu:true  },
];

const TYPE_COLOR = { CRITIQUE:"#e53935", ELEVE:"#fb8c00", MOYEN:"#fdd835", INFO:"#1a6bbf" };
const TYPE_ICON  = { CRITIQUE:"🔴", ELEVE:"🟠", MOYEN:"🟡", INFO:"ℹ️" };

export const NotificationPanel = ({ onClose }) => {
  const { dark } = useTheme();
  const nonLues = NOTIFS.filter(n => !n.lu).length;

  return (
    <div style={{
      position:"absolute", top:54, right:50, width:320, zIndex:200,
      background: dark?"#1e2a3a":"#fff",
      borderRadius:16, boxShadow:"0 8px 32px rgba(0,0,0,0.3)",
      border:`1px solid ${dark?"#2a3a4a":"#eee"}`,
      overflow:"hidden"
    }}>
      {/* Header */}
      <div style={{
        padding:"14px 18px", display:"flex", justifyContent:"space-between", alignItems:"center",
        borderBottom:`1px solid ${dark?"#2a3a4a":"#eee"}`,
        background: dark?"#0d1b2a":"#f8f9fa"
      }}>
        <span style={{ fontWeight:700, fontSize:14 }}>
          🔔 Notifications {nonLues > 0 && (
            <span style={{ background:"#e53935", color:"#fff", borderRadius:20, fontSize:10, padding:"2px 7px", marginLeft:6 }}>
              {nonLues}
            </span>
          )}
        </span>
        <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:"#888", fontSize:18 }}>✕</button>
      </div>

      {/* Liste */}
      <div style={{ maxHeight:320, overflowY:"auto" }}>
        {NOTIFS.map(n => (
          <div key={n.id} style={{
            padding:"12px 18px", display:"flex", gap:12, alignItems:"flex-start",
            background: !n.lu ? (dark?"#1a2a3a":"#f0f7ff") : "transparent",
            borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`,
            cursor:"pointer", transition:"background 0.2s"
          }}>
            <span style={{ fontSize:18, marginTop:2 }}>{TYPE_ICON[n.type]}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight: n.lu?400:700, color: dark?"#e0e0e0":"#333", lineHeight:1.4 }}>
                {n.msg}
              </div>
              <div style={{ fontSize:10, color:"#888", marginTop:4 }}>{n.time}</div>
            </div>
            {!n.lu && (
              <div style={{ width:8, height:8, borderRadius:"50%", background: TYPE_COLOR[n.type], marginTop:4, flexShrink:0 }} />
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        padding:"10px 18px", textAlign:"center",
        borderTop:`1px solid ${dark?"#2a3a4a":"#eee"}`,
        fontSize:12, color:"#1a6bbf", fontWeight:600, cursor:"pointer"
      }}>
        Tout marquer comme lu
      </div>
    </div>
  );
};