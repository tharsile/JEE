// ─── Modal.jsx ──────────────────────────────────────────────────────
import { useTheme } from "../../context/ThemeContext"; // 👈 AJOUTE CETTE LIGNE

export const Modal = ({ open, onClose, title, children }) => {
  const { dark } = useTheme();
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 20
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: dark ? "#1e2a3a" : "#fff",
        borderRadius: 16, padding: 28, width: "100%", maxWidth: 480,
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        border: `1px solid ${dark ? "#2a3a4a" : "#eee"}`
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>{title}</span>
          <button onClick={onClose} style={{
            background: "none", border: "none", cursor: "pointer",
            color: dark ? "#aaa" : "#666", fontSize: 20
          }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};