// ─── Input.jsx ──────────────────────────────────────────────────────
import { useTheme } from "../../context/ThemeContext"; //


export const Input = ({ label, value, onChange, type = "text", options = null }) => {
  const { dark } = useTheme();
  const base = {
    width: "100%", padding: "10px 14px", borderRadius: 10,
    border: `1px solid ${dark ? "#2a3a4a" : "#ddd"}`,
    background: dark ? "#0d1b2a" : "#f8f9fa",
    color: dark ? "#e0e0e0" : "#333",
    fontSize: 13, outline: "none", marginTop: 4,
  };
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ fontSize: 12, color: dark ? "#888" : "#666", fontWeight: 600 }}>{label}</label>
      {options ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={base}>
          <option value="">-- Choisir --</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} style={base} />
      )}
    </div>
  );
};