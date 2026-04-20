// ════════════════════════════════════════════════════════════════════
// src/pages/Dashboard.jsx
// ════════════════════════════════════════════════════════════════════
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useTheme } from "../context/ThemeContext";
import { Card  } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ZONES_DATA, REGIONS_DATA, COLORS, TYPE_ICONS } from "../data/mockData";

export const Dashboard = () => {
  const { dark } = useTheme();

  const risqueCount = Object.entries(
    ZONES_DATA.reduce((acc, z) => { acc[z.risque] = (acc[z.risque] || 0) + 1; return acc; }, {})
  ).map(([name, value]) => ({ name, value, color: COLORS[name] }));

  const typeCount = Object.entries(
    ZONES_DATA.reduce((acc, z) => { acc[z.type] = (acc[z.type] || 0) + 1; return acc; }, {})
  ).map(([name, value]) => ({ name: `${TYPE_ICONS[name]} ${name}`, value }));

  const alertes = ZONES_DATA.filter(z => z.risque === "CRITIQUE" || z.risque === "ELEVE");

  return (
    <div>
      <h2 style={{ marginBottom:24, fontSize:22, fontWeight:800 }}>📊 Tableau de bord</h2>

      {/* KPI */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:14, marginBottom:24 }}>
        {[
          { v:ZONES_DATA.length,                                          l:"Total zones", c:"#1a6bbf", i:"📍" },
          { v:risqueCount.find(r=>r.name==="CRITIQUE")?.value || 0,       l:"Critiques",   c:"#e53935", i:"🔴" },
          { v:risqueCount.find(r=>r.name==="ELEVE")?.value   || 0,        l:"Élevées",     c:"#fb8c00", i:"🟠" },
          { v:REGIONS_DATA.length,                                        l:"Régions",     c:"#27ae60", i:"🗺️" },
          { v:alertes.length,                                             l:"En alerte",   c:"#9b59b6", i:"🚨" },
        ].map((s, i) => (
          <Card key={i}>
            <div style={{ fontSize:11, color:"#888", fontWeight:600, marginBottom:6 }}>{s.l}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:30, fontWeight:800, color:s.c }}>{s.v}</div>
              <span style={{ fontSize:24 }}>{s.i}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Graphiques */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
        <Card>
          <div style={{ fontWeight:700, marginBottom:16 }}>Zones par niveau de risque</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={risqueCount}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark?"#2a3a4a":"#f0f0f0"} />
              <XAxis dataKey="name" tick={{ fill:dark?"#aaa":"#666", fontSize:11 }} />
              <YAxis tick={{ fill:dark?"#aaa":"#666", fontSize:11 }} />
              <Tooltip contentStyle={{ background:dark?"#1e2a3a":"#fff", border:"none", borderRadius:10 }} />
              <Bar dataKey="value" radius={[6,6,0,0]}>
                {risqueCount.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{ fontWeight:700, marginBottom:16 }}>Répartition des risques</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={risqueCount} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" label={({ value }) => `${value}`}>
                {risqueCount.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background:dark?"#1e2a3a":"#fff", border:"none", borderRadius:10 }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Types */}
      <Card style={{ marginBottom:24 }}>
        <div style={{ fontWeight:700, marginBottom:16 }}>Zones par type</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={typeCount} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={dark?"#2a3a4a":"#f0f0f0"} />
            <XAxis type="number" tick={{ fill:dark?"#aaa":"#666", fontSize:11 }} />
            <YAxis type="category" dataKey="name" width={140} tick={{ fill:dark?"#aaa":"#666", fontSize:11 }} />
            <Tooltip contentStyle={{ background:dark?"#1e2a3a":"#fff", border:"none", borderRadius:10 }} />
            <Bar dataKey="value" fill="#1a6bbf" radius={[0,6,6,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Alertes */}
      <Card>
        <div style={{ fontWeight:700, marginBottom:14 }}>🚨 Zones en alerte ({alertes.length})</div>
        {alertes.map((z, i) => (
          <div key={i} style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"12px 14px", marginBottom:8, borderRadius:10,
            background:dark?"#0d1b2a":"#f8f9fa",
            border:`1px solid ${dark?"#2a3a4a":"#eee"}`
          }}>
            <div>
              <div style={{ fontWeight:600, fontSize:14 }}>{TYPE_ICONS[z.type]} {z.nom}</div>
              <div style={{ fontSize:11, color:"#888", marginTop:2 }}>{z.region} · {z.lat.toFixed(4)}, {z.lon.toFixed(4)}</div>
            </div>
            <Badge label={z.risque} color={COLORS[z.risque]} />
          </div>
        ))}
      </Card>
    </div>
  );
};