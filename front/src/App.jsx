import { useState, useMemo } from "react";
import { ThemeCtx }       from "./context/ThemeContext";
import { Sidebar }        from "./components/layout/Sidebar";
import { Topbar  }        from "./components/layout/Topbar";
import { Accueil }        from "./pages/Accueil";
import { Dashboard }      from "./pages/Dashboard";
import { Carte }          from "./pages/Carte";
import { ZonesPage }      from "./pages/ZonesPage";
import { RegionsPage }    from "./pages/RegionsPage";
import { DecisionsPage }  from "./pages/DecisionsPage";
import { AdminPage }      from "./pages/AdminPage";

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("accueil");
  const [user, setUser] = useState(null); // utilisateur connecté

  const themeVal = useMemo(() => ({ dark, setDark }), [dark]);

  const bg  = dark ? "#0a0f1a" : "#f0f4f8";
  const txt = dark ? "#e0e0e0" : "#1a1a2e";

  const pages = {
    accueil:   <Accueil setPage={setPage} />,
    dashboard: <Dashboard />,
    carte:     <Carte />,
    zones:     <ZonesPage />,
    regions:   <RegionsPage />,
    decisions: <DecisionsPage />,
    admin:     <AdminPage currentUser={user} />,
  };

  return (
    <ThemeCtx.Provider value={themeVal}>
      <div style={{ display:"flex", minHeight:"100vh", background:bg, color:txt, fontFamily:"'Segoe UI',sans-serif" }}>

        <Sidebar page={page} setPage={setPage} user={user} />

        <div style={{ flex:1, marginLeft:220, display:"flex", flexDirection:"column", minHeight:"100vh" }}>

          <Topbar
            page={page}
            user={user}
            onLogin={setUser}
            onLogout={() => { setUser(null); setPage("accueil"); }}
          />

          <div style={{ flex:1, padding:"24px", maxWidth:1200, width:"100%" }}>
            {pages[page]}
          </div>

        </div>
      </div>
    </ThemeCtx.Provider>
  );
}