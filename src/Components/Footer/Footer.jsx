import React from "react";

export default function Footer(){
  return (
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      <div>© {new Date().getFullYear()} Электроник магазин</div>
      <div style={{fontSize:13,color:"var(--muted)"}}>Бардык укуктар корголгон. Доставка, оплата жана гарантия барактары иштейт.</div>
    </div>
  )
}