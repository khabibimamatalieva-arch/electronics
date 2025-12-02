import React from "react";
import "./Warranty.css";

const Warranty = () => {
  return (
    <div className="warranty">
      <div className="warranty-container">

        <h1 className="warranty-title">Гарантия</h1>
        <p className="warranty-subtitle">
          Биз бардык техникаларга расмий гарантия сунуштайбыз. Ар бир кардар
          сатып алган товар боюнча камкордукта болот.
        </p>

        {/* Блоктор */}
        <div className="warranty-grid">

          <div className="warranty-card">
            <img src="/icons/shield.svg" alt="" className="warranty-icon" />
            <h3>Расмий гарантия</h3>
            <p>
              Бардык смартфон, ноутбук жана электрондук товарлар расмий
              өндүрүүчү тарабынан берилген гарантияга ээ.
            </p>
          </div>

          <div className="warranty-card">
            <img src="/icons/receipt.svg" alt="" className="warranty-icon" />
            <h3>Кепилдик мөөнөтү</h3>
            <p>
              Гарантия мөөнөтү: 12–24 ай. Так мөөнөт ар бир товар барагында
              көрсөтүлгөн.
            </p>
          </div>

          <div className="warranty-card">
            <img src="/icons/tools.svg" alt="" className="warranty-icon" />
            <h3>Тейлөө жана оңдоо</h3>
            <p>
              Товарда кемчилик чыкса – биздин сервис борборго кайрылсаңыз болот.
            </p>
          </div>

          <div className="warranty-card">
            <img src="/icons/box.svg" alt="" className="warranty-icon" />
            <h3>Алмаштыруу / Кайтаруу</h3>
            <p>
              Товар бузулган, туура эмес келген же кемчилик табылса –
              14 күн ичинде алмашып же кайтарып беребиз.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Warranty;