// ════════════════════════════════════════════════════════════════════
// src/pages/ZonesPage.jsx
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card  } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Btn   } from "../components/ui/Btn";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { ZONES_DATA, COLORS, TYPE_ICONS } from "../data/mockData";

export const ZonesPage = () => {
  const { dark } = useTheme();
  const [zones,  setZones]  = useState(ZONES_DATA);
  const [search, setSearch] = useState("");
  const [fRisque,setFRisque]= useState("");
  const [modal,  setModal]  = useState(false);
  const [edit,   setEdit]   = useState(null);
  const [form,   setForm]   = useState({ nom:"",lat:"",lon:"",type:"",risque:"",region:"",desc:"" });
  const [toast,  setToast]  = useState(null);

  const show = (msg, c="#27ae60") => { setToast({msg,c}); setTimeout(()=>setToast(null),3000); };

  const filtered = zones.filter(z =>
    z.nom.toLowerCase().includes(search.toLowerCase()) && (fRisque===""||z.risque===fRisque)
  );

  const openAdd  = () => { setEdit(null); setForm({nom:"",lat:"",lon:"",type:"URBAIN",risque:"MOYEN",region:"",desc:""}); setModal(true); };
  const openEdit = z  => { setEdit(z);    setForm({nom:z.nom,lat:z.lat,lon:z.lon,type:z.type,risque:z.risque,region:z.region,desc:z.desc}); setModal(true); };

  const save = () => {
    if (!form.nom||!form.lat||!form.lon) { show("Remplissez tous les champs !","#e53935"); return; }
    if (edit) {
      setZones(prev => prev.map(z => z.id===edit.id ? {...z,...form,lat:+form.lat,lon:+form.lon} : z));
      show("Zone modifiée ✅");
    } else {
      setZones(prev => [...prev, { id:Date.now(), ...form, lat:+form.lat, lon:+form.lon }]);
      show("Zone créée ✅");
    }
    setModal(false);
  };

  const del = id => { setZones(prev => prev.filter(z => z.id!==id)); show("Zone supprimée","#fb8c00"); };

  return (
    <div>
      {toast && (
        <div style={{ position:"fixed",top:20,right:20,zIndex:2000,background:toast.c,color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:700,fontSize:13,boxShadow:"0 4px 20px rgba(0,0,0,0.3)" }}>{toast.msg}</div>
      )}
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12 }}>
        <h2 style={{ fontSize:22,fontWeight:800 }}>📍 Gestion des Zones</h2>
        <Btn onClick={openAdd}>+ Nouvelle zone</Btn>
      </div>
      <Card style={{ marginBottom:16, padding:"14px 20px" }}>
        <div style={{ display:"flex",gap:12,flexWrap:"wrap",alignItems:"center" }}>
          <input placeholder="🔍 Rechercher une zone..." value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:1,minWidth:200,padding:"9px 14px",borderRadius:10,border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,background:dark?"#0d1b2a":"#f8f9fa",color:dark?"#e0e0e0":"#333",fontSize:13,outline:"none" }} />
          <select value={fRisque} onChange={e=>setFRisque(e.target.value)} style={{ padding:"9px 14px",borderRadius:10,border:`1px solid ${dark?"#2a3a4a":"#ddd"}`,background:dark?"#0d1b2a":"#f8f9fa",color:dark?"#e0e0e0":"#333",fontSize:13,outline:"none" }}>
            <option value="">Tous les risques</option>
            {["CRITIQUE","ELEVE","MOYEN","FAIBLE"].map(n=><option key={n} value={n}>{n}</option>)}
          </select>
          <span style={{ fontSize:12,color:"#888" }}>{filtered.length} zone(s)</span>
        </div>
      </Card>
      <Card style={{ padding:0, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%",borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:dark?"#0d1b2a":"#f5f7fa" }}>
                {["Nom","Type","Risque","Région","Latitude","Longitude","Actions"].map(h=>(
                  <th key={h} style={{ padding:"12px 16px",textAlign:"left",fontSize:12,fontWeight:700,color:dark?"#7ec8e3":"#1565c0",borderBottom:`1px solid ${dark?"#2a3a4a":"#eee"}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((z,i)=>(
                <tr key={z.id} style={{ background:i%2===0?"transparent":dark?"#0d1b2a22":"#fafafa",transition:"background 0.1s" }}
                  onMouseEnter={e=>e.currentTarget.style.background=dark?"#1e2a3a44":"#f0f7ff"}
                  onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"transparent":dark?"#0d1b2a22":"#fafafa"}>
                  <td style={{ padding:"12px 16px",fontSize:13,fontWeight:600,borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>{TYPE_ICONS[z.type]} {z.nom}</td>
                  <td style={{ padding:"12px 16px",fontSize:12,borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>{z.type}</td>
                  <td style={{ padding:"12px 16px",borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}><Badge label={z.risque} color={COLORS[z.risque]} /></td>
                  <td style={{ padding:"12px 16px",fontSize:12,borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>{z.region}</td>
                  <td style={{ padding:"12px 16px",fontSize:12,fontFamily:"monospace",borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>{z.lat.toFixed(4)}</td>
                  <td style={{ padding:"12px 16px",fontSize:12,fontFamily:"monospace",borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>{z.lon.toFixed(4)}</td>
                  <td style={{ padding:"12px 16px",borderBottom:`1px solid ${dark?"#2a3a4a":"#f0f0f0"}` }}>
                    <div style={{ display:"flex",gap:6 }}>
                      <Btn size="sm" onClick={()=>openEdit(z)}>✏️</Btn>
                      <Btn size="sm" color="#e53935" onClick={()=>del(z.id)}>🗑️</Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title={edit?"Modifier la zone":"Nouvelle zone"}>
        <Input label="Nom de la zone" value={form.nom} onChange={v=>setForm(p=>({...p,nom:v}))} />
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
          <Input label="Latitude"  type="number" value={form.lat} onChange={v=>setForm(p=>({...p,lat:v}))} />
          <Input label="Longitude" type="number" value={form.lon} onChange={v=>setForm(p=>({...p,lon:v}))} />
        </div>
        <Input label="Type"            value={form.type}   onChange={v=>setForm(p=>({...p,type:v}))}   options={["URBAIN","RURAL","COTIER","FORET","MONTAGNE","AGRICOLE"]} />
        <Input label="Niveau de risque" value={form.risque} onChange={v=>setForm(p=>({...p,risque:v}))} options={["FAIBLE","MOYEN","ELEVE","CRITIQUE"]} />
        <Input label="Région"      value={form.region} onChange={v=>setForm(p=>({...p,region:v}))} />
        <Input label="Description" value={form.desc}   onChange={v=>setForm(p=>({...p,desc:v}))} />
        <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
          <Btn variant="outlined" color="#888" onClick={()=>setModal(false)}>Annuler</Btn>
          <Btn onClick={save}>{edit?"Modifier":"Créer"}</Btn>
        </div>
      </Modal>
    </div>
  );
};
