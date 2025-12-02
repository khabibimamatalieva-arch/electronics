import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { load } from "../../utils/storage";
import "./Header.css"

export default function Header(){
  const navigate = useNavigate();
  const cart = load("cart", []);
  const fav = load("favorites", []);

  return (
    <>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div
          style={{
            fontWeight:800,
            fontSize:18,
            color:"#0b76ef",
            cursor:"pointer"
          }}
          onClick={()=>navigate("/")}
        >
        Смартфон дукон

        </div>

        <div className="nav" style={{marginLeft:8}}>
          <NavLink to="/" className={({isActive})=>isActive?"active":""}>
            Главная
          </NavLink>
          <NavLink to="/Sale" className={({isActive})=>isActive?"active":""}>
            Акциялар
          </NavLink>
          <NavLink to="/catalog" className={({isActive})=>isActive?"active":""}>
            Категориялар
          </NavLink>

          <NavLink to="/delivery" className={({isActive})=>isActive?"active":""}>
            Доставка
          </NavLink>


          <NavLink to="/warranty" className={({isActive})=>isActive?"active":""}>
          Гарантия
          </NavLink>

          <NavLink to="/contacts" className={({isActive})=>isActive?"active":""}> 
            Контакты
          </NavLink>
          <NavLink to="/cart" className={({isActive})=>isActive?"active":""}>
            🛒 Корзина
          </NavLink>
           <NavLink to="FAQ" className={({isActive})=>isActive?"active":""}>
          Поддержка"
          </NavLink>
            <NavLink to="Favorites " className={({isActive})=>isActive?"active":""}>
          Избранные
          </NavLink>

        </div>
      </div>

      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <NavLink to="/favorites" style={{padding:8}}>
          {/* ❤️ {fav.length} */}
        </NavLink>

        <NavLink to="/cart" style={{padding:8}}>
          {/* 🛒 {cart.reduce((s,it)=>s+it.qty,0)} */}
        </NavLink>

        {/* <button
          className="btn ghost"
          onClick={()=>navigate("/auth")}
        >
          Кирүү
        </button> */}
      </div>
    </>
  );
}
