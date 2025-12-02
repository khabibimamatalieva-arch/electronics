import React, { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  const [open, setOpen] = useState(null);
  const [sending, setSending] = useState(false);

  const toggle = (i) => setOpen(open === i ? null : i);

 
  const sendToTelegram = async () => {
    setSending(true);

    const TOKEN = "8316728263:AAE0LcyTyKGqsNT49_KRm3zu73DCw1kpAmI"; 
    const CHAT_ID = "YOUR_CHAT_ID";

    const text = `
📩 FAQ бетинен кардар байланышкысы келди!
👉 Кардар "Колдоо менен байланышуу" кнопкасын басты.
    `;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text }),
      });

      const data = await res.json();

      if (data.ok) {
        alert("Telegram'га кабар жөнөтүлдү!");
      } else {
        alert("Ката кетти: " + data.description);
      }
    } catch (err) {
      console.error(err);
      alert("Кабар жөнөтүүдө ката кетти!");
    } finally {
      setSending(false);
    }
  };

  const faq = [
    { q: "Заказ канча убакытта жетет?", a: "Шаар ичинде 1–2 күн, региондорго 2–5 күн." },
    { q: "Оплата кандай жасалат?", a: "Элсом, Банковский карта, Наличные курьерге, Терминал аркылуу төлөй аласыз." },
    { q: "Гарантия барбы?", a: "Бардык смартфондорго 1 жыл заводдук гарантия берилет." },
    { q: "Товарды кайтарып берсе болобу?", a: "14 күндүн ичинде өндүрүштүк кемчилик болсо — акысыз алмаштыруу же кайтаруу." },
    { q: "Колдоо кызматы менен кантип байланышам?", a: "Телефон: +996 228-03-55-54 • WhatsApp: +996 228-03-55-54 • Email: support@els10.kg" },
  ];

  return (
    <div className="faq">
      <div className="faq-container">
        <h1 className="faq-title">FAQ / Поддержка</h1>
        <p className="faq-subtitle">Жашоодо көп берилген суроолор жана жооптор</p>

        <div className="faq-list">
          {faq.map((item, i) => (
            <div className="faq-item" key={i}>
              <div className="faq-question" onClick={() => toggle(i)}>
                <span>{item.q}</span>
                <img src="/icons/arrow-down.svg" className={open === i ? "arrow rotate" : "arrow"} />
              </div>
              <div className={open === i ? "faq-answer show" : "faq-answer"}>{item.a}</div>
            </div>
          ))}
        </div>

        <div className="support-card">
          <h2>Сизге жардам керекпи?</h2>
          <p>Биздин колдоо кызматы сиз үчүн 24/7 иштейт.</p>

          <div className="support-contacts">
            <p>📞 +996 228-03-55-54</p>
            <p>💬 WhatsApp: +996 228-03-55-54</p>
            <p>✉ support@els10.kg</p>
          </div>

          <button className="support-btn" onClick={sendToTelegram} disabled={sending}>
            {sending ? "Жөнөтүлүүдө..." : "Колдоо менен байланышуу"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
