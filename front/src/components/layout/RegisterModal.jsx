// ════════════════════════════════════════════════════════════════════
// src/components/layout/RegisterModal.jsx
// Le rôle est assigné par le super administrateur — pas à l'inscription
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

export const RegisterModal = ({ onClose, onSwitchLogin }) => {
  const { dark } = useTheme();
  const [step,    setStep]    = useState(1);
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [form,    setForm]    = useState({
    nom: "", prenom: "", email: "", password: "", confirm: ""
    // ✅ plus de champ "role" — assigné par le super admin après validation
  });

  const inputStyle = {
    width:"100%", padding:"11px 14px", borderRadius:10,
    border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,
    background: dark?"#0d1b2a":"#f8f9fa",
    color: dark?"#e0e0e0":"#333",
    fontSize:13, outline:"none", boxSizing:"border-box", marginTop:4
  };
  const labelStyle = { fontSize:12, color:"#888", fontWeight:600 };

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const valider = () => {
    if (!form.nom || !form.prenom)      return "Nom et prénom obligatoires.";
    if (!form.email.includes("@"))      return "Email invalide.";
    if (form.password.length < 6)       return "Mot de passe minimum 6 caractères.";
    if (form.password !== form.confirm) return "Les mots de passe ne correspondent pas.";
    return null;
  };

  // Calcul force mot de passe
  const getForce = (pwd) => {
    if (pwd.length < 6)  return 1;
    if (pwd.length < 10) return 2;
    if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/)) return 4;
    return 3;
  };
  const forceLabels = ["","Trop court","Acceptable","Bien","Fort ✅"];
  const forceColors = ["","#e53935","#fb8c00","#fdd835","#27ae60"];

  const handleRegister = () => {
    const err = valider();
    if (err) { setError(err); return; }
    setLoading(true); setError("");

    // Remplacer par fetch API WildFly :
    // await fetch("http://localhost:8080/geodecision/api/auth/register", {
    //   method:"POST", headers:{"Content-Type":"application/json"},
    //   body: JSON.stringify({ nom:form.nom, prenom:form.prenom, email:form.email, password:form.password })
    // });
    setTimeout(() => { setLoading(false); setStep(2); }, 1000);
  };

  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.65)",
      display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000, padding:16
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: dark?"#1e2a3a":"#fff",
        borderRadius:20, padding:32, width:"100%", maxWidth:440,
        boxShadow:"0 24px 64px rgba(0,0,0,0.4)",
        border:`1px solid ${dark?"#2a3a4a":"#eee"}`,
        maxHeight:"90vh", overflowY:"auto"
      }}>

        {step === 1 ? (
          <>
            {/* Header */}
            <div style={{ textAlign:"center", marginBottom:24 }}>
              <div style={{ fontSize:36, marginBottom:8 }}>📝</div>
              <div style={{ fontWeight:800, fontSize:20, color:"#1a6bbf" }}>Créer un compte</div>
              <div style={{ fontSize:12, color:"#888", marginTop:2 }}>GéoDecision Madagascar</div>
            </div>

            {/* Nom & Prénom */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              <div>
                <label style={labelStyle}>Nom</label>
                <input placeholder="Rakoto" value={form.nom} onChange={f("nom")} style={inputStyle}/>
              </div>
              <div>
                <label style={labelStyle}>Prénom</label>
                <input placeholder="Jean" value={form.prenom} onChange={f("prenom")} style={inputStyle}/>
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom:12 }}>
              <label style={labelStyle}>Email</label>
              <input type="email" placeholder="jean@example.mg"
                value={form.email} onChange={f("email")} style={inputStyle}/>
            </div>

            {/* Mot de passe */}
            <div style={{ marginBottom:12 }}>
              <label style={labelStyle}>Mot de passe</label>
              <input type="password" placeholder="••••••••"
                value={form.password} onChange={f("password")} style={inputStyle}/>
            </div>

            {/* Confirmer */}
            <div style={{ marginBottom:12 }}>
              <label style={labelStyle}>Confirmer le mot de passe</label>
              <input type="password" placeholder="••••••••"
                value={form.confirm} onChange={f("confirm")} style={inputStyle}
                onKeyDown={e => e.key==="Enter" && handleRegister()}/>
            </div>

            {/* Force mot de passe */}
            {form.password.length > 0 && (
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:11, color:"#888", marginBottom:4 }}>Force du mot de passe</div>
                <div style={{ display:"flex", gap:4, marginBottom:4 }}>
                  {[1,2,3,4].map(i => {
                    const force = getForce(form.password);
                    return (
                      <div key={i} style={{
                        flex:1, height:4, borderRadius:4,
                        background: i <= force ? forceColors[force] : dark?"#2a3a4a":"#eee",
                        transition:"background 0.3s"
                      }}/>
                    );
                  })}
                </div>
                <div style={{ fontSize:10, color: forceColors[getForce(form.password)] }}>
                  {forceLabels[getForce(form.password)]}
                </div>
              </div>
            )}

            {/* Info rôle — assigné par admin */}
            <div style={{
              marginBottom:16, padding:"12px 14px", borderRadius:10,
              background: dark?"#0d1b2a":"#f0f7ff",
              border:`1px solid ${dark?"#1a3a5a":"#bcd8f5"}`,
              display:"flex", gap:10, alignItems:"flex-start"
            }}>
              <span style={{ fontSize:18, flexShrink:0 }}>ℹ️</span>
              <div>
                <div style={{ fontSize:12, fontWeight:700, color:"#1a6bbf", marginBottom:2 }}>
                  Rôle attribué par l'administrateur
                </div>
                <div style={{ fontSize:11, color:"#888", lineHeight:1.5 }}>
                  Votre compte sera créé avec le statut <strong>En attente</strong>.
                  Un super administrateur vous attribuera un rôle (Observateur, Analyste ou Admin)
                  après validation de votre demande.
                </div>
              </div>
            </div>

            {/* Erreur */}
            {error && (
              <div style={{ color:"#e53935", fontSize:12, marginBottom:12, padding:"8px 12px", background:"#e5393511", borderRadius:8 }}>
                ⚠️ {error}
              </div>
            )}

            {/* Bouton créer */}
            <button onClick={handleRegister} disabled={loading} style={{
              width:"100%", padding:"12px", borderRadius:12, border:"none",
              background: loading?"#888":"linear-gradient(135deg,#1a6bbf,#27ae60)",
              color:"#fff", fontWeight:700, fontSize:14,
              cursor: loading?"not-allowed":"pointer", transition:"all 0.2s"
            }}>
              {loading ? "Envoi en cours..." : "✅ Soumettre ma demande"}
            </button>

            {/* Lien login */}
            <div style={{ textAlign:"center", marginTop:16, fontSize:12, color:"#888" }}>
              Déjà un compte ?{" "}
              <span onClick={onSwitchLogin}
                style={{ color:"#1a6bbf", fontWeight:700, cursor:"pointer" }}>
                Se connecter
              </span>
            </div>
          </>
        ) : (
          /* ── Étape 2 : Succès ── */
          <div style={{ textAlign:"center", padding:"20px 0" }}>
            <div style={{ fontSize:64, marginBottom:16 }}>📬</div>
            <div style={{ fontWeight:800, fontSize:20, marginBottom:8, color:"#27ae60" }}>
              Demande envoyée !
            </div>
            <div style={{ fontSize:13, color:"#888", lineHeight:1.7, marginBottom:20 }}>
              Bonjour <strong>{form.prenom} {form.nom}</strong>,<br/>
              votre demande de compte a bien été soumise.
            </div>

            {/* Étapes suivantes */}
            <div style={{
              textAlign:"left", background:dark?"#0d1b2a":"#f8f9fa",
              borderRadius:12, padding:"16px 18px", marginBottom:24,
              border:`1px solid ${dark?"#2a3a4a":"#eee"}`
            }}>
              <div style={{ fontSize:12, fontWeight:700, marginBottom:12, color:dark?"#7ec8e3":"#1565c0" }}>
                Prochaines étapes :
              </div>
              {[
                ["1️⃣", "Un super administrateur examine votre demande"],
                ["2️⃣", "Il vous attribue un rôle adapté à vos besoins"],
                ["3️⃣", "Vous recevez une confirmation par email"],
                ["4️⃣", "Vous pouvez alors vous connecter"],
              ].map(([ic, txt]) => (
                <div key={ic} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8, fontSize:12, color:"#888" }}>
                  <span>{ic}</span><span>{txt}</span>
                </div>
              ))}
            </div>

            <button onClick={onSwitchLogin} style={{
              padding:"12px 28px", borderRadius:12, border:"none",
              background:"linear-gradient(135deg,#1a6bbf,#27ae60)",
              color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer"
            }}>
              🔐 Retour à la connexion
            </button>
          </div>
        )}
      </div>
    </div>
  );
};