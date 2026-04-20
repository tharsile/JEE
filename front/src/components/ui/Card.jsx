// ─── Card.jsx ───────────────────────────────────────────────────────
import { useTheme } from "../../context/ThemeContext";

export const Card = ({ children, style = {}, onClick }) => {
  const { dark } = useTheme();
  return (
    <div onClick={onClick} style={{
      background: dark ? "#1e2a3a" : "#ffffff",
      borderRadius: 16, padding: 20,
      boxShadow: dark ? "0 4px 20px rgba(0,0,0,0.4)" : "0 4px 20px rgba(0,0,0,0.08)",
      border: `1px solid ${dark ? "#2a3a4a" : "#f0f0f0"}`,
      cursor: onClick ? "pointer" : "default",
      transition: "all 0.2s",
      ...style
    }}>{children}</div>
  );
};