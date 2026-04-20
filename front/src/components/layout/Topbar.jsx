// ════════════════════════════════════════════════════════════════════
// src/components/layout/Topbar.jsx  (mis à jour)
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { MENU }            from "./Sidebar";
import { NotificationPanel } from "./NotificationPanel";
import { LoginModal }        from "./LoginModal";
import { RegisterModal }     from "./RegisterModal";

const NOTIF_COUNT = 2;

export const Topbar = ({ page }) => {
  const { dark } = useTheme();
  const [showNotifs,   setShowNotifs]   = useState(false);
  const [modal,        setModal]        = useState(null); // null | "login" | "register"
  const [user,         setUser]         = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const current   = MENU.find(m => m.id === page);
  const handleLogin  = (u) => { setUser(u); setModal(null); };
  const handleLogout = ()  => { setUser(null); setShowUserMenu(false); };

  return (
    <>
      <div style={{
        position:"sticky", top:0, zIndex:99,
        background: dark?"rgba(10,15,26,0.95)":"rgba(240,244,248,0.95)",
        backdropFilter:"blur(10px)",
        borderBottom:`1px solid ${dark?"#1e2a3a":"#e0e0e0"}`,
        padding:"12px 24px", display:"flex",
        justifyContent:"space-between", alignItems:"center"
      }}>
        {/* Titre page */}
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>{current?.icon} {current?.label}</div>
          <div style={{ fontSize:11, color:"#888" }}>GéoDecision Madagascar</div>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:12, position:"relative" }}>

          {/* Statut serveur */}
          <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px", borderRadius:20, background:"#27ae6022", border:"1px solid #27ae6055" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:"#27ae60" }}/>
            <span style={{ fontSize:12, color:"#27ae60", fontWeight:600 }}>WildFly actif</span>
          </div>

          {/* Cloche */}
          <div onClick={() => { setShowNotifs(p=>!p); setShowUserMenu(false); }}
            style={{ position:"relative", cursor:"pointer", padding:6 }}>
            <span style={{ fontSize:20 }}>🔔</span>
            {NOTIF_COUNT > 0 && (
              <span style={{
                position:"absolute", top:0, right:0,
                background:"#e53935", color:"#fff", borderRadius:"50%",
                fontSize:9, fontWeight:700, width:16, height:16,
                display:"flex", alignItems:"center", justifyContent:"center"
              }}>{NOTIF_COUNT}</span>
            )}
          </div>

          {/* Avatar ou bouton login */}
          {user ? (
            <div style={{ position:"relative" }}>
              <div onClick={() => { setShowUserMenu(p=>!p); setShowNotifs(false); }} style={{
                width:36, height:36, borderRadius:"50%",
                background:"linear-gradient(135deg,#1a6bbf,#27ae60)",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer",
                border:"2px solid #27ae60"
              }}>
                {user.initiale || user.prenom?.[0]?.toUpperCase() || "U"}
              </div>

              {showUserMenu && (
                <div style={{
                  position:"absolute", top:44, right:0, width:210, zIndex:200,
                  background:dark?"#1e2a3a":"#fff",
                  borderRadius:14, boxShadow:"0 8px 32px rgba(0,0,0,0.3)",
                  border:`1px solid ${dark?"#2a3a4a":"#eee"}`, overflow:"hidden"
                }}>
                  <div style={{ padding:"14px 16px", borderBottom:`1px solid ${dark?"#2a3a4a":"#eee"}`, background:dark?"#0d1b2a":"#f8f9fa" }}>
                    <div style={{ fontWeight:700, fontSize:13 }}>👤 {user.prenom} {user.nom}</div>
                    <div style={{ fontSize:11, color:"#888", marginTop:2 }}>{user.email}</div>
                    <span style={{ background:"#1a6bbf22", color:"#1a6bbf", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:20, marginTop:6, display:"inline-block" }}>
                      {user.role}
                    </span>
                  </div>
                  {[["⚙️","Paramètres"],["👤","Mon profil"]].map(([ic,lb])=>(
                    <div key={lb} style={{ padding:"11px 16px", fontSize:13, cursor:"pointer", display:"flex", gap:10, alignItems:"center", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}
                      onMouseEnter={e=>e.currentTarget.style.background=dark?"#2a3a4a":"#f5f5f5"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      {ic} {lb}
                    </div>
                  ))}
                  <div onClick={handleLogout} style={{ padding:"11px 16px", fontSize:13, cursor:"pointer", color:"#e53935", display:"flex", gap:10, alignItems:"center", fontWeight:600 }}
                    onMouseEnter={e=>e.currentTarget.style.background="#e5393511"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    🚪 Se déconnecter
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => { setModal("login"); setShowNotifs(false); }} style={{
              padding:"7px 16px", borderRadius:10, border:"none",
              background:"linear-gradient(135deg,#1a6bbf,#27ae60)",
              color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer"
            }}>
              🔐 Se connecter
            </button>
          )}
        </div>

        {showNotifs && <NotificationPanel onClose={() => setShowNotifs(false)} />}
      </div>

      {/* Modals */}
      {modal === "login" && (
        <LoginModal
          onClose={() => setModal(null)}
          onLogin={handleLogin}
          onSwitchRegister={() => setModal("register")}
        />
      )}
      {modal === "register" && (
        <RegisterModal
          onClose={() => setModal(null)}
          onSwitchLogin={() => setModal("login")}
        />
      )}
    </>
  );
};