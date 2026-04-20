// ════════════════════════════════════════════════════════════════════
// Dans Sidebar.jsx — ajouter l'entrée admin dans MENU
// Visible uniquement si l'utilisateur est SUPER_ADMIN
// ════════════════════════════════════════════════════════════════════
import { useTheme } from "../../context/ThemeContext";

// Modifier MENU pour qu'il accepte un filtre par rôle :
export const MENU = [
  { id:"accueil",   label:"Accueil",        icon:"🏠",  roles:null },
  { id:"dashboard", label:"Dashboard",      icon:"📊",  roles:null },
  { id:"carte",     label:"Carte",          icon:"🗺️",  roles:null },
  { id:"zones",     label:"Zones",          icon:"📍",  roles:null },
  { id:"regions",   label:"Régions",        icon:"🌍",  roles:null },
  { id:"decisions", label:"Décisions",      icon:"⚡",  roles:null },
  { id:"admin",     label:"Utilisateurs",   icon:"👑",  roles:["SUPER_ADMIN"] }, // ← nouveau
];

// Dans le composant Sidebar, filtrer selon le rôle :
export const Sidebar = ({ page, setPage, user }) => {  // ← ajouter "user" en prop
  const { dark, setDark } = useTheme();
  const side = dark ? "#0d1b2a" : "#1a2a4a";

  // Filtrer les items selon le rôle de l'utilisateur connecté
  const menuVisible = MENU.filter(m =>
    m.roles === null || (user && m.roles.includes(user.role))
  );

  return (
    <div style={{ width:220, background:side, display:"flex", flexDirection:"column", position:"fixed", top:0, left:0, bottom:0, zIndex:100 }}>
      {/* Logo */}
      <div style={{ padding:"24px 20px 16px", borderBottom:"1px solid #ffffff15" }}>
        <div style={{ fontSize:22, fontWeight:900, color:"#7ec8e3" }}>🌍 GéoDec.</div>
        <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:2 }}>Madagascar</div>
      </div>

      {/* Nav — utiliser menuVisible au lieu de MENU */}
      <nav style={{ flex:1, padding:"12px 10px", overflowY:"auto" }}>
        {menuVisible.map(m => {
          const on = page === m.id;
          return (
            <div key={m.id} onClick={() => setPage(m.id)} style={{
              display:"flex", alignItems:"center", gap:12,
              padding:"10px 14px", borderRadius:12, marginBottom:4,
              background: on ? "rgba(122,198,227,0.2)" : "transparent",
              borderLeft: on ? "3px solid #7ec8e3" : "3px solid transparent",
              cursor:"pointer", transition:"all 0.2s",
              color: on ? "#7ec8e3" : "rgba(255,255,255,0.6)",
            }}
              onMouseEnter={e=>{ if(!on) e.currentTarget.style.background="rgba(255,255,255,0.06)"; }}
              onMouseLeave={e=>{ if(!on) e.currentTarget.style.background="transparent"; }}
            >
              <span style={{ fontSize:18 }}>{m.icon}</span>
              <span style={{ fontSize:14, fontWeight:on?700:400 }}>{m.label}</span>
              {/* Badge pour les items réservés */}
              {m.roles && (
                <span style={{ marginLeft:"auto", fontSize:9, background:"#e5393522", color:"#e53935", padding:"2px 6px", borderRadius:10, fontWeight:700 }}>
                  ADMIN
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Toggle dark/light — inchangé */}
      <div style={{ padding:"16px 20px", borderTop:"1px solid #ffffff15" }}>
        <div onClick={() => setDark(!dark)} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 14px", borderRadius:12, background:"rgba(255,255,255,0.06)", cursor:"pointer" }}>
          <span style={{ fontSize:13, color:"rgba(255,255,255,0.7)" }}>{dark?"☀️ Mode clair":"🌙 Mode sombre"}</span>
          <div style={{ width:38, height:20, borderRadius:10, background:dark?"#1a6bbf":"#ccc", position:"relative" }}>
            <div style={{ width:16, height:16, borderRadius:"50%", background:"#fff", position:"absolute", top:2, left:dark?20:2, transition:"left 0.2s" }}/>
          </div>
        </div>
        <div style={{ marginTop:10, fontSize:10, color:"rgba(255,255,255,0.25)", textAlign:"center" }}>Jakarta EE 10 + WildFly 36</div>
      </div>
    </div>
  );
};