import React from "react";
import "./About.css";

export default function About() {
    const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const exists = cart.find((item) => item.id === product.id);

  if (exists) {
    exists.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};
  return (
    <div className="about-page">
      <div className="container about-inner">

        <header className="about-hero">
          <div className="hero-text">
            <h1>Биз жөнүндө</h1>
            <p className="lead">
              ELS10 — Кыргызстандагы ишенимдүү электроника онлайн-дүкөнү. Биз
              сапат, кызмат жана ылдам жеткирүү үчүн күн сайын эмгектенип жатабыз.
            </p>
            <div className="hero-cta">
              <button className="btn primary" onClick={() => window.location.href = "/catalog"}>
                Каталогту карап көрүү
              </button>
              <button className="btn ghost" onClick={() => window.location.href = "/contacts"}>
                Байланыш
              </button>
            </div>
          </div>

          <div className="hero-media">
            <img src="/images/about-hero.png" alt="about hero" />
          </div>
        </header>

       
        <section className="about-mission">
          <div className="mission-text">
            <h2>Биздин миссия</h2>
            <p>
              Кардарлар үчүн эң ыңгайлуу жана коопсуз онлайн-шопинг тажрыйбасын түзүү;
              сапаттуу товарларды жеткирип, ыкчам жана адилеттүү сервис көрсөтүү.
            </p>
          </div>

          <div className="mission-stats">
            <div className="stat">
              <div className="stat-value">+5 жыл</div>
              <div className="stat-label">Рынанжылык рынокто</div>
            </div>
            <div className="stat">
              <div className="stat-value">50K+</div>
              <div className="stat-label">Канааттанган кардарлар</div>
            </div>
            <div className="stat">
              <div className="stat-value">1000+</div>
              <div className="stat-label">Товарлар</div>
            </div>
          </div>
        </section>

      
        <section className="about-advantages">
          <h3>Эмне үчүн бизди тандашат?</h3>
          <div className="advantages-grid">
            <div className="adv-card">
              <img src="/icons/shield.svg" alt="icon" />
              <h4>Расмий гарантия</h4>
              <p>Ар бир жаңы товарга өндүрүүчүнүн расмий гарантиясы берилет.</p>
            </div>

            <div className="adv-card">
              <img src="/icons/truck.svg" alt="icon" />
              <h4>Жылдам жеткирүү</h4>
              <p>Бишкек — 1–2 күн, облус — 2–5 күн ичинде жеткирүү.</p>
            </div>

            <div className="adv-card">
              <img src="/icons/quality.svg" alt="icon" />
              <h4>Сапат жана текшерүү</h4>
              <p>Ар бир товар жөнөтүүдөн мурда сапат боюнча текшерилет.</p>
            </div>

            <div className="adv-card">
              <img src="/icons/support.svg" alt="icon" />
              <h4>Колдоо 24/7</h4>
              <p>Колдоо кызматы бардык суроолор боюнча жардам берет.</p>
            </div>
          </div>
        </section>

      
        <section className="about-team">
          <h3>Биздин команда</h3>
          <p className="team-lead">Жетекчилер жана негизги адистер</p>

          <div className="team-grid">
            <div className="team-card">
              <img src="/images/team-1.jpg" alt="team member" />
              <div className="team-info">
                <strong>Нурбек С.</strong>
                <span>CEO</span>
              </div>
            </div>

            <div className="team-card">
              <img src="/images/team-2.jpg" alt="team member" />
              <div className="team-info">
                <strong>Айсулуу А.</strong>
                <span>COO</span>
              </div>
            </div>

            <div className="team-card">
              <img src="/images/team-3.jpg" alt="team member" />
              <div className="team-info">
                <strong>Эрмек К.</strong>
                <span>Таркатуу жана логистика</span>
              </div>
            </div>

            <div className="team-card">
              <img src="/images/team-4.jpg" alt="team member" />
              <div className="team-info">
                <strong>Азамат Т.</strong>
                <span>Колдоо кызматы</span>
              </div>
            </div>
          </div>
        </section>

      
        <section className="about-cta">
          <div className="cta-inner">
            <h3>Биз менен иштешкиңиз келеби?</h3>
            <p>Сураныч, бизге жазып же чалуу — бардык суроолоруңузга ыкчам жооп беребиз.</p>
            <div className="hero-cta">
              <button className="btn primary" onClick={() => window.location.href = "/contacts"}>Байланыш</button>
              <button className="btn ghost" onClick={() => window.location.href = "/sales"}>Акциялар</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
