import { useState, useEffect, useRef, createContext, useContext } from "react";

const ThemeCtx = createContext(null);
const useTheme = () => useContext(ThemeCtx);

const darkPalette = {
  bg:"#0F0D09", card:"#1A1610", card2:"#201C12", border:"#2C2618",
  gold:"#C49A3C", text:"#F0E8D8", sub:"#8A7A60", muted:"#5A5040",
  green:"#2D9E6B", red:"#C04040", cream:"#F5EDD8",
  header:"#0C0A06", navBg:"#0C0A06",
  sheetBg:"#1C1810", sheetBtn:"#2A2418", dropBg:"#2A2418", dropActive:"#332C1C",
  cardResult:"#F5EDD8", resultText:"#1A1408", resultSub:"#8A7A60",
  rangeTrack:"#2C2618",
};
const lightPalette = {
  bg:"#F5F0E8", card:"#FFFFFF", card2:"#F0EAE0", border:"#D8CEB8",
  gold:"#A07828", text:"#1A1408", sub:"#6A5C40", muted:"#9A8C70",
  green:"#1E7A50", red:"#A03030", cream:"#2A1810",
  header:"#FFFFFF", navBg:"#FFFFFF",
  sheetBg:"#FAF6EE", sheetBtn:"#F0EAE0", dropBg:"#F0EAE0", dropActive:"#E8E0CC",
  cardResult:"#1A1408", resultText:"#F5EDD8", resultSub:"#8A7A60",
  rangeTrack:"#D8CEB8",
};

const P = {
  home:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  orders:"M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2",
  box:"M12 2l9 4.9V17L12 22 3 17V6.9L12 2zM12 22V12M3 7l9 5 9-5",
  bars:"M18 20V10M12 20V4M6 20v-6",
  menu:"M3 12h18M3 6h18M3 18h18",
  settings:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  plus:"M12 5v14M5 12h14", x:"M18 6L6 18M6 6l12 12",
  trending:"M23 6l-9.5 9.5-5-5L1 18", trendDn:"M23 18l-9.5-9.5-5 5L1 6",
  dollar:"M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  edit:"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  chevR:"M9 18l6-6-6-6", chevL:"M15 18l-6-6 6-6", chevD:"M6 9l6 6 6-6",
  target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  calendar:"M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  truck:"M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM18.5 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  user:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  mail:"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  lock:"M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM17 11V7a5 5 0 0 0-10 0v4",
  logout:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  bell:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  calc:"M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14v4M8 18h4",
  image:"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  history:"M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15",
  moon:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
  sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
  help:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01",
  msg:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  bug:"M8 6h-1a5 5 0 0 0-5 5v1h18v-1a5 5 0 0 0-5-5h-1M12 2a3 3 0 0 0-3 3v1h6V5a3 3 0 0 0-3-3zM3 12v4a6 6 0 0 0 12 0v-4M8 16h8M9 20h6",
  info:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8h.01M12 12v4",
  trash:"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
  check:"M20 6L9 17l-5-5",
};

const Icon = ({n,size=20,color,sw=1.6})=>{
  const {C}=useTheme(); const c=color??C.sub;
  return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {(P[n]||"").split("M").filter(Boolean).map((d,i)=><path key={i} d={"M"+d}/>)}
  </svg>);
};

function WeekBars({data,h=60}){
  const {C}=useTheme();
  const [on,setOn]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setOn(true),120);return()=>clearTimeout(t);},[]);
  const max=Math.max(...data.map(d=>d.v),1);
  const dias=["L","M","M","J","V","S","D"];
  return(<div style={{display:"flex",alignItems:"flex-end",gap:6,height:h}}>
    {data.map((d,i)=>(<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
      <div style={{width:"100%",borderRadius:"3px 3px 0 0",background:i===data.length-1?C.gold:C.gold+"45",height:on?`${Math.max((d.v/max)*100,d.v>0?5:0)}%`:"0%",transition:`height .65s cubic-bezier(.34,1.56,.64,1) ${i*55}ms`}}/>
      <span style={{fontSize:8,color:C.muted,fontFamily:"'Inter',sans-serif"}}>{dias[i]}</span>
    </div>))}
  </div>);
}

function Sheet({title,onClose,children}){
  const {C}=useTheme();
  return(<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.72)",display:"flex",alignItems:"flex-end",zIndex:300,backdropFilter:"blur(6px)"}}
    onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div style={{background:C.sheetBg,borderRadius:"20px 20px 0 0",width:"100%",maxHeight:"92%",overflowY:"auto",borderTop:`1px solid ${C.border}`,animation:"slideUp .22s ease",display:"flex",flexDirection:"column"}}>
      <div style={{width:36,height:4,borderRadius:2,background:C.border,margin:"14px auto 0",flexShrink:0}}/>
      <div style={{padding:"0 20px 32px",flex:1,overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"18px 0 22px"}}>
          <h3 style={{margin:0,fontSize:17,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif"}}>{title}</h3>
          <button onClick={onClose} style={{width:34,height:34,borderRadius:10,background:C.sheetBtn,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Icon n="x" size={15}/>
          </button>
        </div>
        {children}
      </div>
    </div>
  </div>);
}

function SubPage({title,onBack,children}){
  const {C}=useTheme();
  return(<div style={{display:"flex",flexDirection:"column",height:"100%"}}>
    <div style={{background:C.header,borderBottom:`1px solid ${C.border}`,padding:"12px 18px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
      <button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4,color:C.gold,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600}}>
        <Icon n="chevL" size={16} color={C.gold}/> Volver
      </button>
      <span style={{fontSize:15,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif"}}>{title}</span>
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"18px 18px 96px"}}>{children}</div>
  </div>);
}

function Card({children,style={},onClick}){
  const {C}=useTheme();
  return(<div onClick={onClick} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,...style}}>{children}</div>);
}
function SLbl({c}){const {C}=useTheme();return<div style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:1.4,marginBottom:10,fontFamily:"'Montserrat',sans-serif"}}>{c}</div>;}
function FLbl({c}){const {C}=useTheme();return<div style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:1.2,marginBottom:6,fontFamily:"'Montserrat',sans-serif"}}>{c}</div>;}
function TInput({placeholder,type="text",value,onChange}){
  const {C}=useTheme();
  return(<input type={type} placeholder={placeholder} value={value||""} onChange={e=>onChange&&onChange(e.target.value)}
    style={{width:"100%",background:"transparent",border:"none",borderBottom:`1px solid ${C.border}`,padding:"11px 0",color:C.text,fontSize:15,outline:"none",fontFamily:"'Inter',sans-serif",boxSizing:"border-box"}}/>);
}
function Dropdown({value,options,onChange}){
  const {C}=useTheme();
  return(<div style={{position:"relative"}}>
    <select value={value} onChange={e=>onChange(e.target.value)}
      style={{width:"100%",background:"transparent",border:"none",borderBottom:`1px solid ${C.border}`,padding:"11px 0",color:C.text,fontSize:15,outline:"none",fontFamily:"'Inter',sans-serif",appearance:"none",cursor:"pointer"}}>
      {options.map(o=><option key={o} value={o} style={{background:C.card,color:C.text}}>{o}</option>)}
    </select>
    <div style={{position:"absolute",right:0,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}><Icon n="chevD" size={16}/></div>
  </div>);
}
function Toggle({on,setOn}){
  const {C}=useTheme();
  return(<div onClick={()=>setOn&&setOn(!on)} style={{width:48,height:27,borderRadius:14,background:on?C.gold:C.sheetBtn,cursor:"pointer",position:"relative",transition:"background .2s",flexShrink:0,border:`1px solid ${on?C.gold:C.border}`}}>
    <div style={{position:"absolute",top:3,left:on?23:3,width:19,height:19,borderRadius:"50%",background:"#fff",transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,.4)"}}/>
  </div>);
}
function OutlineBtn({label,icon,onClick}){
  const {C}=useTheme();
  return(<button onClick={onClick} style={{background:"transparent",border:`1.5px solid ${C.border}`,borderRadius:22,padding:"9px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,color:C.text,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600,whiteSpace:"nowrap"}}>
    {icon&&<Icon n={icon} size={14}/>} {label}
  </button>);
}
function PrimaryBtn({label,onClick}){
  const {C}=useTheme();
  return(<button onClick={onClick} style={{width:"100%",padding:"16px",borderRadius:22,border:"none",background:C.gold,color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",marginTop:6}}>{label}</button>);
}
function TabBar({tabs,active,setActive}){
  const {C}=useTheme();
  return(<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
    {tabs.map(t=>(<button key={t} onClick={()=>setActive(t)}
      style={{padding:"8px 18px",borderRadius:22,border:`1px solid ${active===t?C.text:C.border}`,background:active===t?C.text:"transparent",color:active===t?C.bg:C.sub,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600,cursor:"pointer"}}>{t}</button>))}
  </div>);
}
function DashedEmpty({icon,text}){
  const {C}=useTheme();
  return(<div style={{border:`1.5px dashed ${C.border}`,borderRadius:14,padding:"52px 20px",textAlign:"center"}}>
    <Icon n={icon} size={38} color={C.border}/>
    <p style={{color:C.muted,fontSize:15,fontFamily:"'Inter',sans-serif",marginTop:14}}>{text}</p>
  </div>);
}

function EmprendimientoDropdown({onClose}){
  const {C}=useTheme();
  return(<div style={{position:"absolute",top:52,right:18,zIndex:400,minWidth:240}}>
    <div style={{background:C.dropBg,borderRadius:16,border:`1px solid ${C.border}`,overflow:"hidden",boxShadow:"0 8px 32px rgba(0,0,0,.3)"}}>
      <div style={{padding:"12px 16px",display:"flex",alignItems:"center",gap:12,borderBottom:`1px solid ${C.border}`,background:C.dropActive}}>
        <div style={{width:36,height:36,borderRadius:8,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🏪</div>
        <span style={{flex:1,fontSize:14,fontWeight:600,color:C.text,fontFamily:"'Inter',sans-serif"}}>Mi Emprendimiento</span>
        <Icon n="check" size={16} color={C.gold} sw={2.5}/>
      </div>
      <button onClick={onClose} style={{width:"100%",padding:"16px",background:"transparent",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:36,height:36,borderRadius:8,background:C.sheetBtn,border:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon n="plus" size={16} color={C.gold}/></div>
        <span style={{fontSize:16,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>Nuevo emprendimiento</span>
      </button>
    </div>
  </div>);
}

function Inicio({setSec}){
  const {C}=useTheme();
  const wd=[{v:0},{v:0},{v:0},{v:0},{v:0},{v:0},{v:0}];
  return(<div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{paddingTop:4}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Mi Emprendimiento</h1>
        <Icon n="edit" size={16}/>
      </div>
      <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:5}}>domingo, 7 de junio</p>
    </div>
    <Card style={{padding:"18px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
        <div>
          <div style={{fontSize:10,color:C.muted,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:7}}>Ingresos del mes</div>
          <div style={{fontSize:38,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif",letterSpacing:-.5,lineHeight:1}}>$ 0</div>
          <div style={{fontSize:13,color:C.green,marginTop:9,fontFamily:"'Inter',sans-serif",fontWeight:500,display:"flex",alignItems:"center",gap:4}}>
            <Icon n="trending" size={13} color={C.green} sw={2}/>+12% frente a la semana anterior
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:10,color:C.muted,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:7}}>Estimado mes</div>
          <div style={{fontSize:22,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>$ 0</div>
        </div>
      </div>
      <WeekBars data={wd} h={56}/>
    </Card>
    <div>
      <SLbl c="Acciones rápidas"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {[{label:"Nuevo\npedido",icon:"target",sec:"pedidos"},{label:"Ver stock",icon:"trending",sec:"stock"}].map(({label,icon,sec})=>(
          <button key={sec} onClick={()=>setSec(sec)} style={{background:C.card2,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left"}}>
            <div style={{width:40,height:40,borderRadius:11,background:C.sheetBtn,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon n={icon} size={20} color={C.gold}/></div>
            <span style={{fontSize:14,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif",lineHeight:1.35,whiteSpace:"pre-line"}}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  </div>);
}

function Pedidos(){
  const {C}=useTheme();
  const [filtro,setFiltro]=useState("Todos");
  const [modal,setModal]=useState(false);
  const [lugar,setLugar]=useState("");
  const [total,setTotal]=useState("");
  const [entregado,setEntregado]=useState("");
  const [estadoPago,setEstadoPago]=useState("Sin pagar");
  const [metodoPago,setMetodoPago]=useState("Ninguno");
  const [nota,setNota]=useState("");
  return(<div style={{display:"flex",flexDirection:"column",gap:14}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",paddingTop:4}}>
      <div>
        <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Pedidos</h1>
        <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>0 pedidos</p>
      </div>
      <OutlineBtn label="Nuevo" icon="plus" onClick={()=>setModal(true)}/>
    </div>
    <TabBar tabs={["Todos","Pendiente","Confirmado","Entregado"]} active={filtro} setActive={setFiltro}/>
    <Card style={{padding:"48px 20px",textAlign:"center",marginTop:4}}>
      <Icon n="orders" size={38} color={C.border}/>
      <p style={{color:C.muted,fontSize:15,fontFamily:"'Inter',sans-serif",marginTop:14}}>No hay pedidos</p>
    </Card>
    {modal&&(<Sheet title="Nuevo pedido" onClose={()=>setModal(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        <div><FLbl c="Lugar"/><TInput placeholder="Punto de entrega" value={lugar} onChange={setLugar}/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div><FLbl c="Total $"/><TInput placeholder="0" type="number" value={total} onChange={setTotal}/></div>
          <div><FLbl c="Entregado $"/><TInput placeholder="0" type="number" value={entregado} onChange={setEntregado}/></div>
        </div>
        <div><FLbl c="Estado de pago"/><Dropdown value={estadoPago} options={["Sin pagar","Pagado","Parcial"]} onChange={setEstadoPago}/></div>
        <div><FLbl c="Método de pago"/><Dropdown value={metodoPago} options={["Ninguno","Efectivo","Transferencia","Tarjeta","MercadoPago"]} onChange={setMetodoPago}/></div>
        <div><FLbl c="Nota rápida"/><TInput placeholder="Info importante del pedido" value={nota} onChange={setNota}/></div>
        <PrimaryBtn label="Crear pedido" onClick={()=>setModal(false)}/>
      </div>
    </Sheet>)}
  </div>);
}

function Stock(){
  const {C}=useTheme();
  const [tab,setTab]=useState("Productos");
  const [modal,setModal]=useState(false);
  return(<div style={{display:"flex",flexDirection:"column",gap:14}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",paddingTop:4}}>
      <div>
        <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Stock</h1>
        <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>0 productos</p>
      </div>
      <OutlineBtn label="Producto" icon="plus" onClick={()=>setModal(true)}/>
    </div>
    <TabBar tabs={["Productos","Dashboard","Historial"]} active={tab} setActive={setTab}/>
    {tab==="Productos"&&<DashedEmpty icon="box" text="Agregá tu primer producto"/>}
    {tab==="Dashboard"&&(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
      {[["TOTAL","0"],["AGOTADOS","0"],["STOCK BAJO","0"]].map(([l,v])=>(
        <Card key={l} style={{padding:"16px 14px"}}>
          <div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:8}}>{l}</div>
          <div style={{fontSize:24,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif"}}>{v}</div>
        </Card>
      ))}
    </div>)}
    {tab==="Historial"&&<DashedEmpty icon="history" text="Sin movimientos registrados"/>}
    {modal&&(<Sheet title="Nuevo producto" onClose={()=>setModal(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        <div><FLbl c="Nombre"/><TInput placeholder="Nombre del producto"/></div>
        <div><FLbl c="Stock inicial"/><TInput placeholder="0" type="number"/></div>
        <div><FLbl c="Precio de venta"/><TInput placeholder="0" type="number"/></div>
        <div><FLbl c="Costo unitario"/><TInput placeholder="0" type="number"/></div>
        <PrimaryBtn label="Agregar producto" onClick={()=>setModal(false)}/>
      </div>
    </Sheet>)}
  </div>);
}

function Finanzas(){
  const {C}=useTheme();
  const [modalGasto,setModalGasto]=useState(false);
  const [modalPrecio,setModalPrecio]=useState(false);
  const [ganancia,setGanancia]=useState(30);
  const [gastos,setGastos]=useState([{nombre:"Insumo",monto:1000}]);
  const [cantProd,setCantProd]=useState(1);
  const wd=[{v:0},{v:0},{v:0},{v:0},{v:0},{v:0},{v:0}];
  const costoTotal=gastos.reduce((a,g)=>a+g.monto,0);
  const costoPorUnidad=cantProd>0?costoTotal/cantProd:0;
  const precioSugerido=costoPorUnidad*(1+ganancia/100);
  const gananciaVal=precioSugerido-costoPorUnidad;
  const pct=Math.min(Math.max((ganancia-5)/(300-5),0),1)*100;
  return(<div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",paddingTop:4}}>
      <div>
        <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Finanzas</h1>
        <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>Resumen del mes</p>
      </div>
      <div style={{display:"flex",gap:8}}>
        <OutlineBtn label="Precio" icon="calc" onClick={()=>setModalPrecio(true)}/>
        <OutlineBtn label="Gasto" icon="plus" onClick={()=>setModalGasto(true)}/>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
      {[{l:"INGRESOS",v:"$0",ic:"trending",c:C.green},{l:"GASTOS",v:"$0",ic:"trendDn",c:C.red},{l:"RESULTADO",v:"$0",ic:"dollar",c:C.green}].map(({l,v,ic,c})=>(
        <Card key={l} style={{padding:"14px 12px"}}>
          <Icon n={ic} size={14} color={c}/>
          <div style={{fontSize:9,color:C.muted,fontWeight:700,letterSpacing:1.2,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",margin:"8px 0 5px"}}>{l}</div>
          <div style={{fontSize:20,fontWeight:700,color:l==="RESULTADO"?C.green:C.text,fontFamily:"'Montserrat',sans-serif"}}>{v}</div>
        </Card>
      ))}
    </div>
    <Card style={{padding:"18px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
        <div>
          <div style={{fontSize:10,color:C.muted,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:7}}>Ingresos del mes</div>
          <div style={{fontSize:34,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif",lineHeight:1}}>$ 0</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:10,color:C.muted,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:7}}>Estimado mes</div>
          <div style={{fontSize:22,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>$ 0</div>
        </div>
      </div>
      <WeekBars data={wd} h={56}/>
    </Card>
    <div><SLbl c="Gastos"/><DashedEmpty icon="dollar" text="+ Registrar primer gasto"/></div>
    {modalGasto&&(<Sheet title="Nuevo gasto" onClose={()=>setModalGasto(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        <div><FLbl c="Nombre"/><TInput placeholder="Nombre del gasto"/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div><FLbl c="Monto"/><TInput placeholder="0" type="number"/></div>
          <div><FLbl c="Tipo"/><Dropdown value="Fijo" options={["Fijo","Variable"]} onChange={()=>{}}/></div>
        </div>
        <PrimaryBtn label="Guardar gasto" onClick={()=>setModalGasto(false)}/>
      </div>
    </Sheet>)}
    {modalPrecio&&(<Sheet title="Calcular precio de venta" onClose={()=>setModalPrecio(false)}>
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <FLbl c="Gastos de producción"/>
            <button onClick={()=>setGastos(g=>[...g,{nombre:"",monto:0}])} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600}}>+ Agregar</button>
          </div>
          {gastos.map((g,i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:10,alignItems:"center"}}>
              <input placeholder="Ej: Harina, embalaje..." value={g.nombre}
                onChange={e=>setGastos(gs=>gs.map((x,j)=>j===i?{...x,nombre:e.target.value}:x))}
                style={{flex:1,background:"transparent",border:"none",borderBottom:`1px solid ${C.border}`,padding:"10px 0",color:C.text,fontSize:14,outline:"none",fontFamily:"'Inter',sans-serif"}}/>
              <input type="number" value={g.monto||""}
                onChange={e=>setGastos(gs=>gs.map((x,j)=>j===i?{...x,monto:parseFloat(e.target.value)||0}:x))}
                style={{width:70,background:"transparent",border:"none",borderBottom:`1px solid ${C.border}`,padding:"10px 0",color:C.text,fontSize:14,outline:"none",fontFamily:"'Inter',sans-serif",textAlign:"right"}}/>
            </div>
          ))}
        </div>
        <div><FLbl c="Cantidad producida (unidades)"/><TInput type="number" value={cantProd} onChange={v=>setCantProd(parseInt(v)||1)}/></div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <FLbl c="Ganancia deseada"/>
            <span style={{fontSize:18,fontWeight:700,color:C.gold,fontFamily:"'Montserrat',sans-serif"}}>{ganancia}%</span>
          </div>
          <div style={{position:"relative",height:4,borderRadius:4,background:C.rangeTrack,margin:"8px 0"}}>
            <div style={{position:"absolute",left:0,top:0,height:"100%",borderRadius:4,background:C.gold,width:`${pct}%`}}/>
            <input type="range" min={5} max={300} value={ganancia} onChange={e=>setGanancia(parseInt(e.target.value))}
              style={{position:"absolute",inset:0,width:"100%",opacity:0,cursor:"pointer",height:"100%"}}/>
          </div>
          <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
            {[20,30,50,100,150].map(p=>(
              <button key={p} onClick={()=>setGanancia(p)}
                style={{padding:"6px 14px",borderRadius:20,border:`1px solid ${ganancia===p?C.text:C.border}`,background:ganancia===p?C.text:"transparent",color:ganancia===p?C.bg:C.sub,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600,cursor:"pointer"}}>{p}%</button>
            ))}
          </div>
        </div>
        <div style={{background:C.cardResult,borderRadius:16,padding:"20px 18px"}}>
          <div style={{fontSize:10,color:C.resultSub,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:14}}>Resultado</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            <div>
              <div style={{fontSize:10,color:C.resultSub,fontWeight:700,letterSpacing:1,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:4}}>Costo total</div>
              <div style={{fontSize:20,fontWeight:700,color:C.resultText,fontFamily:"'Montserrat',sans-serif"}}>${costoTotal.toLocaleString("es-AR")}</div>
            </div>
            <div>
              <div style={{fontSize:10,color:C.resultSub,fontWeight:700,letterSpacing:1,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:4}}>Costo/unidad</div>
              <div style={{fontSize:20,fontWeight:700,color:C.resultText,fontFamily:"'Montserrat',sans-serif"}}>${Math.round(costoPorUnidad).toLocaleString("es-AR")}</div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div>
              <div style={{fontSize:10,color:C.resultSub,fontWeight:700,letterSpacing:1,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:4}}>Precio sugerido</div>
              <div style={{fontSize:28,fontWeight:700,color:C.resultText,fontFamily:"'Montserrat',sans-serif"}}>${Math.round(precioSugerido).toLocaleString("es-AR")}</div>
            </div>
            <div>
              <div style={{fontSize:10,color:C.resultSub,fontWeight:700,letterSpacing:1,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif",marginBottom:4}}>Ganancia</div>
              <div style={{fontSize:24,fontWeight:700,color:C.green,fontFamily:"'Montserrat',sans-serif"}}>+${Math.round(gananciaVal).toLocaleString("es-AR")}</div>
            </div>
          </div>
        </div>
      </div>
    </Sheet>)}
  </div>);
}

function Mas({setSec}){
  const {C}=useTheme();
  return(<div style={{display:"flex",flexDirection:"column",gap:14}}>
    <div style={{paddingTop:4}}>
      <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Más</h1>
      <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>Secciones adicionales</p>
    </div>
    {[{icon:"target",label:"Metas",desc:"Objetivos mensuales",sec:"metas"},{icon:"calendar",label:"Calendario",desc:"Eventos y entregas",sec:"calendario"},{icon:"truck",label:"Proveedores",desc:"Directorio de proveedores",sec:"proveedores"}].map(it=>(
      <Card key={it.label} style={{padding:"14px 16px",cursor:"pointer"}} onClick={()=>setSec(it.sec)}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:44,height:44,borderRadius:12,background:C.sheetBtn,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon n={it.icon} size={20} color={C.gold}/></div>
          <div style={{flex:1}}>
            <p style={{fontWeight:700,fontSize:14,color:C.text,fontFamily:"'Montserrat',sans-serif",margin:0}}>{it.label}</p>
            <p style={{fontSize:12,color:C.muted,fontFamily:"'Inter',sans-serif",marginTop:2}}>{it.desc}</p>
          </div>
          <Icon n="chevR" size={16} color={C.border}/>
        </div>
      </Card>
    ))}
  </div>);
}

function Metas({onBack}){
  const {C}=useTheme();
  const [modal,setModal]=useState(false);
  return(<SubPage title="Metas" onBack={onBack}>
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Metas</h1>
          <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>0 en progreso · 0 logradas</p>
        </div>
        <OutlineBtn label="Meta" icon="plus" onClick={()=>setModal(true)}/>
      </div>
      <DashedEmpty icon="target" text="Creá tu primera meta"/>
      {modal&&(<Sheet title="Nueva meta" onClose={()=>setModal(false)}>
        <div style={{display:"flex",flexDirection:"column",gap:20}}>
          <div><FLbl c="Nombre de la meta"/><TInput placeholder="Ej: Vender $50.000 este mes"/></div>
          <div><FLbl c="Monto objetivo"/><TInput placeholder="0" type="number"/></div>
          <div><FLbl c="Fecha límite"/><TInput type="date"/></div>
          <PrimaryBtn label="Crear meta" onClick={()=>setModal(false)}/>
        </div>
      </Sheet>)}
    </div>
  </SubPage>);
}

function Calendario({onBack}){
  const {C}=useTheme();
  const [view,setView]=useState("Mes");
  const [mes,setMes]=useState(5);
  const [anio]=useState(2026);
  const [diaSeleccionado,setDiaSeleccionado]=useState(8);
  const [modal,setModal]=useState(false);
  const [titulo,setTitulo]=useState("");
  const [tipo,setTipo]=useState("Tarea");
  const [fecha,setFecha]=useState("2026-06-08");
  const [hora,setHora]=useState("");
  const [notas,setNotas]=useState("");
  const meses=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  const diasSemana=["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
  const horas=["Sin hora","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];
  const getDias=()=>{const p=new Date(anio,mes,1).getDay(),t=new Date(anio,mes+1,0).getDate(),c=[];for(let i=0;i<p;i++)c.push(null);for(let i=1;i<=t;i++)c.push(i);return c;};
  const fmtFecha=(iso)=>{if(!iso)return "";const [y,m,d]=iso.split("-");return `${d}/${m}/${y}`;};
  return(<SubPage title="Calendario" onBack={onBack}>
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Calendario</h1>
          <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>0 eventos</p>
        </div>
        <OutlineBtn label="Nuevo" icon="plus" onClick={()=>setModal(true)}/>
      </div>
      <TabBar tabs={["Mes","Semana","Día"]} active={view} setActive={setView}/>
      <Card style={{padding:"18px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <button onClick={()=>setMes(m=>m===0?11:m-1)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><Icon n="chevL" size={18}/></button>
          <span style={{fontSize:16,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif"}}>{meses[mes]} {anio}</span>
          <button onClick={()=>setMes(m=>m===11?0:m+1)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><Icon n="chevR" size={18}/></button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:8}}>
          {diasSemana.map(d=><div key={d} style={{textAlign:"center",fontSize:11,color:C.muted,fontFamily:"'Inter',sans-serif",fontWeight:500,padding:"4px 0"}}>{d}</div>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
          {getDias().map((d,i)=>(<button key={i} onClick={()=>d&&setDiaSeleccionado(d)}
            style={{textAlign:"center",fontSize:14,fontWeight:d===diaSeleccionado?700:400,color:d===diaSeleccionado?C.bg:d?C.text:C.border,background:d===diaSeleccionado?C.text:"transparent",borderRadius:10,padding:"10px 4px",border:"none",cursor:d?"pointer":"default",fontFamily:"'Montserrat',sans-serif"}}>{d||""}</button>))}
        </div>
      </Card>
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <span style={{fontSize:10,color:C.muted,fontWeight:700,letterSpacing:1.4,textTransform:"uppercase",fontFamily:"'Montserrat',sans-serif"}}>Hoy · 0 eventos</span>
          <button onClick={()=>setModal(true)} style={{background:"none",border:"none",cursor:"pointer",color:C.gold,fontSize:13,fontFamily:"'Montserrat',sans-serif",fontWeight:600}}>+ Agregar</button>
        </div>
        <div style={{border:`1.5px dashed ${C.border}`,borderRadius:14,padding:"20px",textAlign:"center"}}>
          <p style={{color:C.muted,fontSize:14,fontFamily:"'Inter',sans-serif"}}>Sin eventos este día</p>
        </div>
      </div>
      {modal&&(<Sheet title="Nuevo evento" onClose={()=>setModal(false)}>
        <div style={{display:"flex",flexDirection:"column",gap:22}}>
          <div><FLbl c="TÍTULO *"/><TInput placeholder="Nombre del evento" value={titulo} onChange={setTitulo}/></div>
          <div><FLbl c="TIPO"/><Dropdown value={tipo} options={["Tarea","Entrega","Reunión","Recordatorio","Otro"]} onChange={setTipo}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            <div>
              <FLbl c="FECHA"/>
              <div style={{position:"relative"}}>
                <div style={{display:"flex",alignItems:"center",gap:6,borderBottom:`1px solid ${C.border}`,paddingBottom:11,paddingTop:11}}>
                  <span style={{flex:1,fontSize:15,color:fecha?C.text:C.muted,fontFamily:"'Inter',sans-serif"}}>{fecha?fmtFecha(fecha):"dd/mm/aaaa"}</span>
                  <Icon n="chevD" size={16}/>
                </div>
                <input type="date" value={fecha} onChange={e=>setFecha(e.target.value)} style={{position:"absolute",inset:0,opacity:0,cursor:"pointer",width:"100%"}}/>
              </div>
            </div>
            <div><FLbl c="HORA"/><Dropdown value={hora||"Sin hora"} options={horas} onChange={v=>setHora(v==="Sin hora"?"":v)}/></div>
          </div>
          <div><FLbl c="NOTAS"/><TInput placeholder="Detalles opcionales" value={notas} onChange={setNotas}/></div>
          <PrimaryBtn label="Guardar evento" onClick={()=>setModal(false)}/>
        </div>
      </Sheet>)}
    </div>
  </SubPage>);
}

function Proveedores({onBack}){
  const {C}=useTheme();
  const [modal,setModal]=useState(false);
  return(<SubPage title="Proveedores" onBack={onBack}>
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:0,fontFamily:"'Montserrat',sans-serif"}}>Proveedores</h1>
          <p style={{color:C.muted,fontSize:13,fontFamily:"'Inter',sans-serif",marginTop:4}}>0 proveedores</p>
        </div>
        <OutlineBtn label="Nuevo" icon="plus" onClick={()=>setModal(true)}/>
      </div>
      <DashedEmpty icon="truck" text="Agregá tu primer proveedor"/>
      {modal&&(<Sheet title="Nuevo proveedor" onClose={()=>setModal(false)}>
        <div style={{display:"flex",flexDirection:"column",gap:20}}>
          <div><FLbl c="Nombre"/><TInput placeholder="Nombre del proveedor"/></div>
          <div><FLbl c="Rubro"/><TInput placeholder="Ej: Packaging, Insumos..."/></div>
          <div><FLbl c="Teléfono"/><TInput placeholder="11-1234-5678" type="tel"/></div>
          <div><FLbl c="Email"/><TInput placeholder="proveedor@email.com" type="email"/></div>
          <PrimaryBtn label="Guardar proveedor" onClick={()=>setModal(false)}/>
        </div>
      </Sheet>)}
    </div>
  </SubPage>);
}

function Configuracion({onBack,darkMode,setDarkMode}){
  const {C}=useTheme();
  const [notifG,setNotifG]=useState(true);
  const [notifT,setNotifT]=useState(true);
  const [notifV,setNotifV]=useState(false);
  const Row=({icon,label,sub,danger,chevron=true,toggle,toggleOn,toggleSet})=>(
    <div style={{background:C.card,border:`1px solid ${C.border}`,padding:"16px",display:"flex",alignItems:"center",gap:14,cursor:"pointer"}}>
      <Icon n={icon} size={18} color={danger?"#C04040":undefined}/>
      <div style={{flex:1}}>
        <p style={{margin:0,fontSize:14,fontWeight:500,color:danger?"#C04040":C.text,fontFamily:"'Inter',sans-serif"}}>{label}</p>
        {sub&&<p style={{margin:"2px 0 0",fontSize:12,color:C.muted,fontFamily:"'Inter',sans-serif"}}>{sub}</p>}
      </div>
      {toggle?<Toggle on={toggleOn} setOn={toggleSet}/>:chevron&&<Icon n="chevR" size={15} color={C.border}/>}
    </div>
  );
  const Section=({label,children})=>(<div><SLbl c={label}/><div style={{borderRadius:14,overflow:"hidden",display:"flex",flexDirection:"column",gap:1}}>{children}</div></div>);
  return(<SubPage title="Configuración" onBack={onBack}>
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <h1 style={{fontSize:24,fontWeight:700,color:C.text,margin:"4px 0 0",fontFamily:"'Montserrat',sans-serif"}}>Configuración</h1>
      <Section label="CUENTA">
        <Row icon="user" label="Nombre" sub="Mi nombre"/>
        <Row icon="mail" label="Correo" sub="micorreo@email.com"/>
        <Row icon="lock" label="Cambiar contraseña"/>
        <Row icon="logout" label="Cerrar sesión" danger/>
      </Section>
      <Section label="NOTIFICACIONES">
        <Row icon="bell" label="Notificaciones generales" toggle toggleOn={notifG} toggleSet={setNotifG}/>
        <Row icon="bell" label="Recordatorios de tareas" toggle toggleOn={notifT} toggleSet={setNotifT}/>
        <Row icon="bell" label="Avisos de vencimientos" toggle toggleOn={notifV} toggleSet={setNotifV}/>
      </Section>
      <Section label="APARIENCIA">
        <Row icon={darkMode?"moon":"sun"} label={darkMode?"Tema oscuro":"Tema claro"} toggle toggleOn={darkMode} toggleSet={setDarkMode}/>
      </Section>
      <Section label="AYUDA">
        <Row icon="help" label="Preguntas frecuentes"/>
        <Row icon="msg" label="Contactar soporte"/>
        <Row icon="bug" label="Reportar un error"/>
      </Section>
      <Section label="ZONA PELIGROSA">
        <div style={{background:C.card,border:`1px solid ${C.border}`,padding:"16px",display:"flex",alignItems:"center",gap:14,cursor:"pointer"}}>
          <Icon n="trash" size={18} color="#C04040"/>
          <span style={{fontSize:14,fontWeight:500,color:"#C04040",fontFamily:"'Inter',sans-serif"}}>Eliminar cuenta</span>
        </div>
      </Section>
    </div>
  </SubPage>);
}

const NAV=[
  {id:"inicio",icon:"home",label:"Inicio"},
  {id:"pedidos",icon:"orders",label:"Pedidos"},
  {id:"stock",icon:"box",label:"Existencias"},
  {id:"finanzas",icon:"bars",label:"Finanzas"},
  {id:"mas",icon:"menu",label:"Más"},
  {id:"config",icon:"settings",label:"Configuración"},
];

export default function App(){
  const [sec,setSec]=useState("inicio");
  const [showDropdown,setShowDropdown]=useState(false);
  const [darkMode,setDarkMode]=useState(true);
  const scrollRef=useRef(null);
  const C=darkMode?darkPalette:lightPalette;
  useEffect(()=>{scrollRef.current?.scrollTo(0,0);},[sec]);
  const isSubPage=["metas","calendario","proveedores","config"].includes(sec);
  const renderSec=()=>{
    switch(sec){
      case "inicio": return <Inicio setSec={setSec}/>;
      case "pedidos": return <Pedidos/>;
      case "stock": return <Stock/>;
      case "finanzas": return <Finanzas/>;
      case "mas": return <Mas setSec={setSec}/>;
      case "metas": return <Metas onBack={()=>setSec("mas")}/>;
      case "calendario": return <Calendario onBack={()=>setSec("mas")}/>;
      case "proveedores": return <Proveedores onBack={()=>setSec("mas")}/>;
      case "config": return <Configuracion onBack={()=>setSec("mas")} darkMode={darkMode} setDarkMode={setDarkMode}/>;
      default: return <Inicio setSec={setSec}/>;
    }
  };
  return(<ThemeCtx.Provider value={{C,darkMode,setDarkMode}}>
    <div style={{fontFamily:"'Inter',sans-serif",height:"100vh",overflow:"hidden",background:"#080604",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{display:none;}
        button{-webkit-tap-highlight-color:transparent;}
        button:active{opacity:.82;}
        input::placeholder{color:#9A8C70;}
        @keyframes slideUp{from{transform:translateY(28px);opacity:0;}to{transform:translateY(0);opacity:1;}}
      `}</style>
      <div style={{width:"100%",maxWidth:430,height:"100vh",background:C.bg,display:"flex",flexDirection:"column",overflow:"hidden",position:"relative",transition:"background .3s"}}>
        {!isSubPage&&(<div style={{background:C.header,borderBottom:`1px solid ${C.border}`,padding:"12px 18px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"space-between",position:"relative",zIndex:50}}>
          <span style={{fontSize:16,fontWeight:700,color:C.text,fontFamily:"'Montserrat',sans-serif"}}>Emprender</span>
          <button onClick={()=>setShowDropdown(d=>!d)} style={{display:"flex",alignItems:"center",gap:6,background:C.sheetBtn,border:`1px solid ${C.border}`,borderRadius:10,padding:"5px 10px 5px 6px",cursor:"pointer"}}>
            <div style={{width:26,height:26,borderRadius:6,background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>🏪</div>
            <Icon n="chevD" size={14}/>
          </button>
          {showDropdown&&<EmprendimientoDropdown onClose={()=>setShowDropdown(false)}/>}
        </div>)}
        <div ref={scrollRef} style={{flex:1,overflowY:"auto",position:"relative",display:"flex",flexDirection:"column"}}>
          {isSubPage?<div style={{flex:1}}>{renderSec()}</div>:<div style={{padding:"18px 18px 96px"}}>{renderSec()}</div>}
        </div>
        <div style={{position:"absolute",bottom:0,left:0,right:0,background:C.navBg,borderTop:`1px solid ${C.border}`,padding:"8px 0 12px",display:"flex",justifyContent:"space-around",zIndex:100}}>
          {NAV.map(n=>{
            const active=sec===n.id||(n.id==="mas"&&["mas","metas","calendario","proveedores"].includes(sec))||(n.id==="config"&&sec==="config");
            return(<button key={n.id} onClick={()=>setSec(n.id==="config"?"config":n.id)}
              style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"2px 4px",background:"none",border:"none",cursor:"pointer",flex:1,position:"relative"}}>
              {active&&<div style={{position:"absolute",top:-8,left:"50%",transform:"translateX(-50%)",width:22,height:2.5,borderRadius:2,background:C.gold}}/>}
              <Icon n={n.icon} size={21} color={active?C.gold:C.sub}/>
              <span style={{fontSize:9,fontWeight:active?700:400,fontFamily:"'Montserrat',sans-serif",color:active?C.gold:C.sub,whiteSpace:"nowrap",letterSpacing:.2}}>{n.label}</span>
            </button>);
          })}
        </div>
      </div>
    </div>
  </ThemeCtx.Provider>);
}
