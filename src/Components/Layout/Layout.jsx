import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";

export default function Layout(){
  return (
    <>
      <header className="header">
        <div className="container inner">
          <Header />
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="container footer">
        <Footer />
      </footer>
    </>
  )
}