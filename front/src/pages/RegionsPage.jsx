// ════════════════════════════════════════════════════════════════════
// src/pages/RegionsPage.jsx
// ════════════════════════════════════════════════════════════════════
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card  } from "../components/ui/Card";
import { Btn   } from "../components/ui/Btn";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { REGIONS_DATA, ZONES_DATA } from "../data/mockData";

export const RegionsPage = () => {
  const { dark } = useTheme();
  const [regions, setRegions] = useState(REGIONS_DATA);
  const [modal,   setModal]   = useState(false);
  const [edit,    setEdit]    = useState(null);
  const [form,    setForm]    = useState({ nom:"",capitale:"",population:"",superficie:"" });
  const [toast,   setToast]   = useState(null);

  const show = (msg, c="#27ae60") => { setToast({msg,c}); setTimeout(()=>setToast(null),3000); };

  const openAdd  = () => { setEdit(null); setForm({nom:"",capitale:"",population:"",superficie:""}); setModal(true); };
  const openEdit = r  => { setEdit(r);    setForm({nom:r.nom,capitale:r.capitale,population:r.population,superficie:r.superficie}); setModal(true); };

  const save = () => {
    if (!form.nom) { show("Nom requis !","#e53935"); return; }
    if (edit) {
      setRegions(prev => prev.map(r => r.id===edit.id ? {...r,...form,population:+form.population,superficie:+form.superficie} : r));
      show("Région modifiée ✅");
    } else {
      setRegions(prev => [...prev, { id:Date.now(), ...form, population:+form.population, superficie:+form.superficie }]);
      show("Région créée ✅");
    }
    setModal(false);
  };

  return (
    <div>
      {toast && (
        <div style={{ position:"fixed",top:20,right:20,zIndex:2000,background:toast.c,color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:700,fontSize:13,boxShadow:"0 4px 20px rgba(0,0,0,0.3)" }}>{toast.msg}</div>
      )}
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <h2 style={{ fontSize:22,fontWeight:800 }}>🗺️ Gestion des Régions</h2>
        <Btn onClick={openAdd}>+ Nouvelle région</Btn>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16 }}>
        {regions.map(r => (
          <Card key={r.id}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12 }}>
              <div>
                <div style={{ fontWeight:800,fontSize:16 }}>🗺️ {r.nom}</div>
                <div style={{ fontSize:12,color:"#888",marginTop:2 }}>Capitale : {r.capitale}</div>
              </div>
              <div style={{ display:"flex",gap:6 }}>
                <Btn size="sm" onClick={()=>openEdit(r)}>✏️</Btn>
                <Btn size="sm" color="#e53935" onClick={()=>{ setRegions(prev=>prev.filter(x=>x.id!==r.id)); show("Supprimée","#fb8c00"); }}>🗑️</Btn>
              </div>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
              {[["Population",r.population?.toLocaleString(),"👥"],["Superficie",`${r.superficie?.toLocaleString()} km²`,"📐"]].map(([k,v,ic])=>(
                <div key={k} style={{ background:dark?"#0d1b2a":"#f8f9fa",borderRadius:10,padding:"10px 12px",border:`1px solid ${dark?"#2a3a4a":"#eee"}` }}>
                  <div style={{ fontSize:10,color:"#888",marginBottom:4 }}>{ic} {k}</div>
                  <div style={{ fontWeight:700,fontSize:13 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:10,fontSize:12,color:"#888" }}>
              {ZONES_DATA.filter(z=>z.region===r.nom).length} zone(s) dans cette région
            </div>
          </Card>
        ))}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title={edit?"Modifier la région":"Nouvelle région"}>
        <Input label="Nom de la région"    value={form.nom}        onChange={v=>setForm(p=>({...p,nom:v}))} />
        <Input label="Capitale"            value={form.capitale}   onChange={v=>setForm(p=>({...p,capitale:v}))} />
        <Input label="Population"    type="number" value={form.population}  onChange={v=>setForm(p=>({...p,population:v}))} />
        <Input label="Superficie (km²)" type="number" value={form.superficie} onChange={v=>setForm(p=>({...p,superficie:v}))} />
        <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
          <Btn variant="outlined" color="#888" onClick={()=>setModal(false)}>Annuler</Btn>
          <Btn onClick={save}>{edit?"Modifier":"Créer"}</Btn>
        </div>
      </Modal>
    </div>
  );
};
