// ════════════════════════════════════════════════════════════════════
// src/pages/AdminPage.jsx
// Accessible uniquement au SUPER_ADMIN
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

// ── Données simulées — remplacer par fetch API ───────────────────────
const USERS_MOCK = [
  { id:1, nom:"Rakoto",   prenom:"Jean",    email:"jean@example.mg",    role:"EN_ATTENTE",  dateInscription:"2026-03-01", statut:"ACTIF"    },
  { id:2, nom:"Rasoa",    prenom:"Marie",   email:"marie@example.mg",   role:"EN_ATTENTE",  dateInscription:"2026-03-03", statut:"ACTIF"    },
  { id:3, nom:"Randria",  prenom:"Paul",    email:"paul@example.mg",    role:"OBSERVATEUR", dateInscription:"2026-02-20", statut:"ACTIF"    },
  { id:4, nom:"Raivo",    prenom:"Luc",     email:"luc@example.mg",     role:"ANALYSTE",    dateInscription:"2026-02-15", statut:"ACTIF"    },
  { id:5, nom:"Rabe",     prenom:"Sophie",  email:"sophie@example.mg",  role:"ADMIN",       dateInscription:"2026-01-10", statut:"ACTIF"    },
  { id:6, nom:"Rakotobe", prenom:"Henri",   email:"henri@example.mg",   role:"EN_ATTENTE",  dateInscription:"2026-03-07", statut:"ACTIF"    },
  { id:7, nom:"Ranaivo",  prenom:"Claire",  email:"claire@example.mg",  role:"OBSERVATEUR", dateInscription:"2026-02-28", statut:"SUSPENDU" },
];

const ROLE_CONFIG = {
  EN_ATTENTE:  { color:"#888",    bg:"#88888822",  icon:"⏳", label:"En attente"  },
  OBSERVATEUR: { color:"#1a6bbf", bg:"#1a6bbf22",  icon:"👁️", label:"Observateur" },
  ANALYSTE:    { color:"#9b59b6", bg:"#9b59b622",  icon:"📊", label:"Analyste"    },
  ADMIN:       { color:"#fb8c00", bg:"#fb8c0022",  icon:"🔧", label:"Admin"       },
  SUPER_ADMIN: { color:"#e53935", bg:"#e5393522",  icon:"👑", label:"Super Admin" },
};

const STATUT_CONFIG = {
  ACTIF:    { color:"#27ae60", label:"Actif"    },
  SUSPENDU: { color:"#e53935", label:"Suspendu" },
};

// ── Badge ────────────────────────────────────────────────────────────
const RoleBadge = ({ role }) => {
  const cfg = ROLE_CONFIG[role] || ROLE_CONFIG.EN_ATTENTE;
  return (
    <span style={{
      background:cfg.bg, color:cfg.color,
      fontWeight:700, fontSize:11,
      padding:"3px 10px", borderRadius:20,
      border:`1px solid ${cfg.color}55`
    }}>{cfg.icon} {cfg.label}</span>
  );
};

// ── Modal assignation rôle ───────────────────────────────────────────
const AssignRoleModal = ({ user, onClose, onSave }) => {
  const { dark } = useTheme();
  const [role,    setRole]    = useState(user.role === "EN_ATTENTE" ? "OBSERVATEUR" : user.role);
  const [statut,  setStatut]  = useState(user.statut);
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    // Remplacer par fetch API :
    // await fetch(`http://localhost:8080/geodecision/api/admin/utilisateurs/${user.id}/role`, {
    //   method:"PUT", headers:{"Content-Type":"application/json"},
    //   body: JSON.stringify({ role, statut })
    // });
    setTimeout(() => { onSave(user.id, role, statut); onClose(); }, 600);
  };

  const selectStyle = {
    width:"100%", padding:"11px 14px", borderRadius:10,
    border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,
    background:dark?"#0d1b2a":"#f8f9fa",
    color:dark?"#e0e0e0":"#333",
    fontSize:13, outline:"none", marginTop:4, cursor:"pointer"
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000 }}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:dark?"#1e2a3a":"#fff", borderRadius:20, padding:28,
        width:"100%", maxWidth:420,
        boxShadow:"0 24px 64px rgba(0,0,0,0.4)",
        border:`1px solid ${dark?"#2a3a4a":"#eee"}`
      }}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div style={{ fontWeight:800, fontSize:16 }}>👑 Assigner un rôle</div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:"#888", fontSize:20 }}>✕</button>
        </div>

        {/* Infos utilisateur */}
        <div style={{
          display:"flex", alignItems:"center", gap:14, marginBottom:20,
          padding:"14px 16px", borderRadius:12,
          background:dark?"#0d1b2a":"#f8f9fa",
          border:`1px solid ${dark?"#2a3a4a":"#eee"}`
        }}>
          <div style={{
            width:44, height:44, borderRadius:"50%",
            background:"linear-gradient(135deg,#1a6bbf,#27ae60)",
            display:"flex", alignItems:"center", justifyContent:"center",
            color:"#fff", fontWeight:800, fontSize:18, flexShrink:0
          }}>
            {user.prenom[0]}{user.nom[0]}
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:14 }}>{user.prenom} {user.nom}</div>
            <div style={{ fontSize:12, color:"#888" }}>{user.email}</div>
            <div style={{ marginTop:4 }}><RoleBadge role={user.role}/></div>
          </div>
        </div>

        {/* Sélection rôle */}
        <div style={{ marginBottom:14 }}>
          <label style={{ fontSize:12, color:"#888", fontWeight:600 }}>Nouveau rôle</label>
          <select value={role} onChange={e=>setRole(e.target.value)} style={selectStyle}>
            <option value="OBSERVATEUR">👁️ Observateur — consultation uniquement</option>
            <option value="ANALYSTE">📊 Analyste — analyse des zones</option>
            <option value="ADMIN">🔧 Admin — gestion complète</option>
            <option value="SUPER_ADMIN">👑 Super Admin — accès total</option>
          </select>
        </div>

        {/* Sélection statut */}
        <div style={{ marginBottom:20 }}>
          <label style={{ fontSize:12, color:"#888", fontWeight:600 }}>Statut du compte</label>
          <select value={statut} onChange={e=>setStatut(e.target.value)} style={selectStyle}>
            <option value="ACTIF">✅ Actif</option>
            <option value="SUSPENDU">🚫 Suspendu</option>
          </select>
        </div>

        {/* Description du rôle choisi */}
        <div style={{
          marginBottom:20, padding:"10px 14px", borderRadius:10,
          background: ROLE_CONFIG[role]?.bg,
          border:`1px solid ${ROLE_CONFIG[role]?.color}44`,
          fontSize:12, color: ROLE_CONFIG[role]?.color, fontWeight:600
        }}>
          {ROLE_CONFIG[role]?.icon} {
            role === "OBSERVATEUR" ? "Peut consulter les zones et la carte uniquement." :
            role === "ANALYSTE"    ? "Peut analyser les zones et générer des rapports." :
            role === "ADMIN"       ? "Peut gérer les zones, régions et utilisateurs." :
                                     "Accès total — peut assigner les rôles de tous les utilisateurs."
          }
        </div>

        {/* Boutons */}
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button onClick={onClose} style={{
            padding:"9px 20px", borderRadius:10, border:`2px solid #888`,
            background:"transparent", color:"#888", fontWeight:700, cursor:"pointer"
          }}>Annuler</button>
          <button onClick={handleSave} disabled={loading} style={{
            padding:"9px 20px", borderRadius:10, border:"none",
            background: loading?"#888":"linear-gradient(135deg,#1a6bbf,#27ae60)",
            color:"#fff", fontWeight:700, cursor: loading?"not-allowed":"pointer"
          }}>
            {loading ? "Enregistrement..." : "✅ Confirmer"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Page principale ──────────────────────────────────────────────────
export const AdminPage = ({ currentUser }) => {
  const { dark } = useTheme();
  const [users,     setUsers]     = useState(USERS_MOCK);
  const [selected,  setSelected]  = useState(null);
  const [search,    setSearch]    = useState("");
  const [filterRole,setFilterRole]= useState("TOUS");
  const [toast,     setToast]     = useState(null);

  // Garde — seul SUPER_ADMIN accède
  if (!currentUser || currentUser.role !== "SUPER_ADMIN") {
    return (
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:400 }}>
        <div style={{ fontSize:64, marginBottom:16 }}>🚫</div>
        <div style={{ fontWeight:800, fontSize:20, marginBottom:8, color:"#e53935" }}>Accès refusé</div>
        <div style={{ fontSize:13, color:"#888" }}>Cette page est réservée au Super Administrateur.</div>
      </div>
    );
  }

  const showToast = (msg, c="#27ae60") => { setToast({msg,c}); setTimeout(()=>setToast(null),3000); };

  const handleSave = (id, role, statut) => {
    setUsers(prev => prev.map(u => u.id===id ? {...u, role, statut} : u));
    showToast(`Rôle mis à jour ✅`);
  };

  const enAttente = users.filter(u => u.role === "EN_ATTENTE");

  const filtered = users.filter(u =>
    (u.nom + " " + u.prenom + " " + u.email).toLowerCase().includes(search.toLowerCase()) &&
    (filterRole === "TOUS" || u.role === filterRole)
  );

  // Stats
  const stats = [
    { v: users.length,                                    l:"Total utilisateurs", c:"#1a6bbf", i:"👥" },
    { v: enAttente.length,                                l:"En attente",         c:"#888",    i:"⏳" },
    { v: users.filter(u=>u.role==="OBSERVATEUR").length,  l:"Observateurs",       c:"#1a6bbf", i:"👁️" },
    { v: users.filter(u=>u.role==="ANALYSTE").length,     l:"Analystes",          c:"#9b59b6", i:"📊" },
    { v: users.filter(u=>u.role==="ADMIN").length,        l:"Admins",             c:"#fb8c00", i:"🔧" },
    { v: users.filter(u=>u.statut==="SUSPENDU").length,   l:"Suspendus",          c:"#e53935", i:"🚫" },
  ];

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:2000, background:toast.c, color:"#fff", padding:"12px 20px", borderRadius:12, fontWeight:700, fontSize:13, boxShadow:"0 4px 20px rgba(0,0,0,0.3)" }}>
          {toast.msg}
        </div>
      )}

      {/* Titre */}
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:22, fontWeight:800, marginBottom:4 }}>👑 Gestion des Utilisateurs</h2>
        <div style={{ fontSize:13, color:"#888" }}>Super Administrateur — assignation des rôles</div>
      </div>

      {/* Alerte en attente */}
      {enAttente.length > 0 && (
        <div style={{
          marginBottom:20, padding:"14px 18px", borderRadius:14,
          background:"#fb8c0015", border:"1px solid #fb8c0055",
          display:"flex", alignItems:"center", gap:12
        }}>
          <span style={{ fontSize:24 }}>⏳</span>
          <div>
            <div style={{ fontWeight:700, color:"#fb8c00", fontSize:14 }}>
              {enAttente.length} demande(s) en attente d'attribution de rôle
            </div>
            <div style={{ fontSize:12, color:"#888", marginTop:2 }}>
              {enAttente.map(u => `${u.prenom} ${u.nom}`).join(", ")}
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:24 }}>
        {stats.map((s,i) => (
          <div key={i} style={{
            background:dark?"#1e2a3a":"#fff", borderRadius:14, padding:"14px 16px",
            boxShadow:dark?"0 4px 20px rgba(0,0,0,0.3)":"0 4px 20px rgba(0,0,0,0.06)",
            border:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`
          }}>
            <div style={{ fontSize:10, color:"#888", fontWeight:600, marginBottom:4 }}>{s.l}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:26, fontWeight:800, color:s.c }}>{s.v}</div>
              <span style={{ fontSize:20 }}>{s.i}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div style={{
        background:dark?"#1e2a3a":"#fff", borderRadius:14, padding:"14px 18px",
        marginBottom:16, display:"flex", gap:12, flexWrap:"wrap", alignItems:"center",
        border:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`
      }}>
        <input placeholder="🔍 Rechercher un utilisateur..."
          value={search} onChange={e=>setSearch(e.target.value)}
          style={{
            flex:1, minWidth:200, padding:"9px 14px", borderRadius:10,
            border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,
            background:dark?"#0d1b2a":"#f8f9fa",
            color:dark?"#e0e0e0":"#333", fontSize:13, outline:"none"
          }}/>
        <select value={filterRole} onChange={e=>setFilterRole(e.target.value)} style={{
          padding:"9px 14px", borderRadius:10,
          border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,
          background:dark?"#0d1b2a":"#f8f9fa",
          color:dark?"#e0e0e0":"#333", fontSize:13, outline:"none"
        }}>
          <option value="TOUS">Tous les rôles</option>
          {Object.keys(ROLE_CONFIG).map(r => (
            <option key={r} value={r}>{ROLE_CONFIG[r].icon} {ROLE_CONFIG[r].label}</option>
          ))}
        </select>
        <span style={{ fontSize:12, color:"#888" }}>{filtered.length} utilisateur(s)</span>
      </div>

      {/* Table */}
      <div style={{
        background:dark?"#1e2a3a":"#fff", borderRadius:14, overflow:"hidden",
        boxShadow:dark?"0 4px 20px rgba(0,0,0,0.3)":"0 4px 20px rgba(0,0,0,0.06)",
        border:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}`
      }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:dark?"#0d1b2a":"#f5f7fa" }}>
                {["Utilisateur","Email","Rôle actuel","Statut","Inscription","Action"].map(h => (
                  <th key={h} style={{
                    padding:"12px 16px", textAlign:"left",
                    fontSize:12, fontWeight:700,
                    color:dark?"#7ec8e3":"#1565c0",
                    borderBottom:`1px solid ${dark?"#2a3a4a":"#eee"}`
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id}
                  style={{ background: i%2===0?"transparent":dark?"#0d1b2a11":"#fafafa", transition:"background 0.15s" }}
                  onMouseEnter={e=>e.currentTarget.style.background=dark?"#1e2a3a66":"#f0f7ff"}
                  onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"transparent":dark?"#0d1b2a11":"#fafafa"}>

                  {/* Utilisateur */}
                  <td style={{ padding:"14px 16px", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{
                        width:34, height:34, borderRadius:"50%",
                        background:"linear-gradient(135deg,#1a6bbf,#27ae60)",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        color:"#fff", fontWeight:700, fontSize:12, flexShrink:0
                      }}>
                        {u.prenom[0]}{u.nom[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight:600, fontSize:13 }}>{u.prenom} {u.nom}</div>
                        {u.role === "EN_ATTENTE" && (
                          <div style={{ fontSize:10, color:"#fb8c00", fontWeight:600 }}>⚠️ Rôle non assigné</div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td style={{ padding:"14px 16px", fontSize:12, color:"#888", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    {u.email}
                  </td>

                  {/* Rôle */}
                  <td style={{ padding:"14px 16px", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    <RoleBadge role={u.role}/>
                  </td>

                  {/* Statut */}
                  <td style={{ padding:"14px 16px", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    <span style={{
                      background: STATUT_CONFIG[u.statut]?.color + "22",
                      color: STATUT_CONFIG[u.statut]?.color,
                      fontWeight:700, fontSize:11, padding:"3px 10px", borderRadius:20,
                      border:`1px solid ${STATUT_CONFIG[u.statut]?.color}55`
                    }}>
                      {u.statut === "ACTIF" ? "✅" : "🚫"} {STATUT_CONFIG[u.statut]?.label}
                    </span>
                  </td>

                  {/* Date */}
                  <td style={{ padding:"14px 16px", fontSize:12, color:"#888", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    {new Date(u.dateInscription).toLocaleDateString("fr-FR")}
                  </td>

                  {/* Action */}
                  <td style={{ padding:"14px 16px", borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    <button onClick={() => setSelected(u)} style={{
                      padding:"7px 14px", borderRadius:10, border:"none",
                      background: u.role==="EN_ATTENTE"
                        ? "linear-gradient(135deg,#fb8c00,#e53935)"
                        : "linear-gradient(135deg,#1a6bbf,#27ae60)",
                      color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer"
                    }}>
                      {u.role==="EN_ATTENTE" ? "👑 Assigner" : "✏️ Modifier"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal assignation */}
      {selected && (
        <AssignRoleModal
          user={selected}
          onClose={() => setSelected(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};