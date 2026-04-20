// ─── Badge.jsx ──────────────────────────────────────────────────────
export const Badge = ({ label, color }) => (
  <span style={{
    background: color + "22", color, fontWeight: 700,
    fontSize: 11, padding: "3px 10px", borderRadius: 20,
    border: `1px solid ${color}55`
  }}>{label}</span>
);
