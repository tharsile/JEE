import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

// ── Comptes autorisés (remplacer par fetch API WildFly en prod) ──────
const COMPTES = [
  {
    email: "superadmin@geodecision.mg",
    password: "super123",
    nom: "Super Admin", prenom: "", role: "SUPER_ADMIN", initiale: "S"
  },
  {
    email: "admin@geodecision.mg",
    password: "admin123",
    nom: "Administrateur", prenom: "", role: "ADMIN", initiale: "A"
  },
  {
    email: "analyste@geodecision.mg",
    password: "analyste123",
    nom: "Analyste", prenom: "", role: "ANALYSTE", initiale: "AN"
  },
  {
    email: "observateur@geodecision.mg",
    password: "obs123",
    nom: "Observateur", prenom: "", role: "OBSERVATEUR", initiale: "O"
  },
];

const ROLE_CONFIG = {
  SUPER_ADMIN: { color: "#e53935", bg: "#e5393518", icon: "👑" },
  ADMIN:       { color: "#fb8c00", bg: "#fb8c0018", icon: "🔧" },
  ANALYSTE:    { color: "#9b59b6", bg: "#9b59b618", icon: "📊" },
  OBSERVATEUR: { color: "#1a6bbf", bg: "#1a6bbf18", icon: "👁️" },
};

export const LoginModal = ({ onClose, onLogin, onSwitchRegister }) => {
  const { dark } = useTheme();
  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const inputStyle = {
    width: "100%", padding: "11px 14px", borderRadius: 10,
    border: `1px solid ${dark ? "#2a3a4a" : "#ddd"}`,
    background: dark ? "#0d1b2a" : "#f8f9fa",
    color: dark ? "#e0e0e0" : "#333",
    fontSize: 13, outline: "none", boxSizing: "border-box", marginTop: 4
  };

  const handleLogin = () => {
    if (!form.email || !form.password) { setError("Remplissez tous les champs."); return; }
    setLoading(true); setError("");

    // Simulation — remplacer par fetch API WildFly :
    // const res  = await fetch("http://localhost:8080/geodecision/api/auth/login", {
    //   method: "POST", headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form)
    // });
    // const data = await res.json();
    // if (res.ok) { onLogin(data); onClose(); }
    // else setError(data.message);

    setTimeout(() => {
      const compte = COMPTES.find(
        c => c.email === form.email && c.password === form.password
      );
      if (compte) {
        const { password, ...user } = compte; // ne pas exposer le mot de passe
        onLogin(user);
        onClose();
      } else {
        setError("Email ou mot de passe incorrect.");
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: dark ? "#1e2a3a" : "#fff",
        borderRadius: 20, padding: 32, width: "100%", maxWidth: 400,
        boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        border: `1px solid ${dark ? "#2a3a4a" : "#eee"}`
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🌍</div>
          <div style={{ fontWeight: 800, fontSize: 20, color: "#1a6bbf" }}>GéoDecision</div>
          <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Connexion à votre espace</div>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Email</label>
          <input type="email" placeholder="votre@email.mg"
            value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            style={inputStyle} />
        </div>

        {/* Mot de passe */}
        <div style={{ marginBottom: 8 }}>
          <label style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Mot de passe</label>
          <input type="password" placeholder="••••••••"
            value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            style={inputStyle}
            onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>

        {/* Mot de passe oublié */}
        <div style={{ textAlign: "right", marginBottom: 14 }}>
          <span style={{ fontSize: 11, color: "#1a6bbf", cursor: "pointer", fontWeight: 600 }}>
            Mot de passe oublié ?
          </span>
        </div>

        {/* Erreur */}
        {error && (
          <div style={{ color: "#e53935", fontSize: 12, marginBottom: 12, padding: "8px 12px", background: "#e5393511", borderRadius: 8 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Bouton connexion */}
        <button onClick={handleLogin} disabled={loading} style={{
          width: "100%", padding: "12px", borderRadius: 12, border: "none",
          background: loading ? "#888" : "linear-gradient(135deg,#1a6bbf,#27ae60)",
          color: "#fff", fontWeight: 700, fontSize: 14,
          cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s"
        }}>
          {loading ? "Connexion en cours..." : "🔐 Se connecter"}
        </button>

        {/* Séparateur */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
          <div style={{ flex: 1, height: 1, background: dark ? "#2a3a4a" : "#eee" }} />
          <span style={{ fontSize: 11, color: "#888" }}>ou</span>
          <div style={{ flex: 1, height: 1, background: dark ? "#2a3a4a" : "#eee" }} />
        </div>

        {/* Bouton créer compte */}
        <button onClick={onSwitchRegister} style={{
          width: "100%", padding: "11px", borderRadius: 12,
          border: `2px solid #1a6bbf`, background: "transparent",
          color: "#1a6bbf", fontWeight: 700, fontSize: 14, cursor: "pointer"
        }}>
          📝 Créer un compte
        </button>

        {/* Comptes démo — toggle */}
        <div style={{ marginTop: 14 }}>
          <div onClick={() => setShowDemo(p => !p)} style={{
            fontSize: 11, color: "#888", cursor: "pointer", textAlign: "center",
            padding: "6px", borderRadius: 8,
            background: dark ? "#0d1b2a" : "#f8f9fa",
            border: `1px solid ${dark ? "#2a3a4a" : "#eee"}`
          }}>
            {showDemo ? "▲ Masquer" : "▼ Voir les comptes de démonstration"}
          </div>

          {showDemo && (
            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
              {COMPTES.map(c => {
                const cfg = ROLE_CONFIG[c.role];
                return (
                  <div key={c.email}
                    onClick={() => setForm({ email: c.email, password: c.password })}
                    style={{
                      padding: "9px 12px", borderRadius: 10, cursor: "pointer",
                      background: cfg.bg, border: `1px solid ${cfg.color}44`,
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      transition: "opacity 0.2s"
                    }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: cfg.color }}>
                        {cfg.icon} {c.role}
                      </div>
                      <div style={{ fontSize: 11, color: "#888", marginTop: 1 }}>{c.email}</div>
                    </div>
                    <div style={{ fontSize: 10, color: "#888", fontFamily: "monospace" }}>
                      {c.password}
                    </div>
                  </div>
                );
              })}
              <div style={{ fontSize: 10, color: "#888", textAlign: "center", marginTop: 2 }}>
                Cliquer sur un compte pour remplir automatiquement
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};