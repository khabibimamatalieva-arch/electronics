import React from "react";
import "./Contacts.css";

const Contacts = () => {
  return (
    <div className="contacts">
      <div className="contacts-container">

        <h1 className="contacts-title">Контакты</h1>
        <p className="contacts-subtitle">
          Биз менен байланышыңыз. Төмөндө дүкөндүн дареги, телефондор жана иш убактысы көрсөтүлгөн.
        </p>

        {/* GRID */}
        <div className="contacts-grid">

          {/* Дарек */}
          <div className="contacts-card">
            <img src="/icons/location.svg" className="contacts-icon" />
            <h3>Дарек</h3>
            <p>Бишкек ш., Чүй пр., 245</p>
          </div>

          {/* Телефон */}
          <div className="contacts-card">
            <img src="/icons/phone.svg" className="contacts-icon" />
            <h3>Телефон</h3>
            <p>+996 700 123 456</p>
            <p>+996 555 987 654</p>
          </div>

          {/* Email */}
          <div className="contacts-card">
            <img src="/icons/mail.svg" className="contacts-icon" />
            <h3>Email</h3>
            <p>support@els10.kg</p>
          </div>

          {/* Иш убактысы */}
          <div className="contacts-card">
            <img src="/icons/time.svg" className="contacts-icon" />
            <h3>Иш убактысы</h3>
            <p>Дүй→Жек: 09:00 – 20:00</p>
          </div>
        </div>

        {/* КАРТА */}
        <div className="contacts-map">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.886960918363!2d74.59542847638949!3d42.874632671149476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389ec82d609e3e25%3A0x5ddc5b5e45cd8121!2z0JHRg9C70LXQvdGC0LDQvdC-0LUg0KfQtdGA0LXQu9C10LLQsA!5e0!3m2!1sru!2skg!4v1712150953000"
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Contacts;