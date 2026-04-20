// ─── Btn.jsx ────────────────────────────────────────────────────────
import { useTheme } from "../../context/ThemeContext"; //

export const Btn = ({ children, onClick, variant = "filled", color = "#1a6bbf", size = "md", style = {} }) => {
  const sz = size === "sm"
    ? { padding: "5px 14px", fontSize: 12 }
    : { padding: "9px 20px", fontSize: 14 };
  return (
    <button onClick={onClick} style={{
      ...sz, borderRadius: 10,
      border: variant === "outlined" ? `2px solid ${color}` : "none",
      background: variant === "outlined" ? "transparent" : color,
      color: variant === "outlined" ? color : "#fff",
      fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
      ...style
    }}>{children}</button>
  );
};