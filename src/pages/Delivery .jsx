import { useState, useEffect } from "react";
import "./Delivery.css";
import gro from "../assets/gro.png"

const Delivery = () => {
  const [delivery, setDelivery] = useState({
    type: "courier",
    city: "bishkek",
    district: "",
    price: 200,
  });

  useEffect(() => {
    localStorage.setItem("delivery", JSON.stringify(delivery));
  }, [delivery]);

  const update = (e) => {
    const { name, value } = e.target;

    let updated = { ...delivery, [name]: value };

    // Жеткирүү баасын автоматтык эсептөө
    if (name === "city") {
      if (value === "bishkek") updated.price = 200;
      if (value === "oblast") updated.price = 350;
    }

    setDelivery(updated);
  };

  return (
    
    <div className="delivery-page">
      
      <h2>Доставка</h2>
      <div>
        <img src={gro} alt="" />
      </div>

      <div className="delivery-card">
        <h3>Жеткирүү түрү</h3>

        <div className="delivery-types">
          <label>
            <input
              type="radio"
              name="type"
              value="courier"
              checked={delivery.type === "courier"}
              onChange={update}
            />
            Курьер менен
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="pickup"
              checked={delivery.type === "pickup"}
              onChange={update}
            />
            Самовывоз (бекер)
          </label>
        </div>

        {delivery.type === "courier" && (
          <>
            <h3>Шаар</h3>
            <select name="city" value={delivery.city} onChange={update}>
              <option value="bishkek">Бишкек</option>
              <option value="oblast">Область</option>
            </select>

            <h3>Район / Аймак</h3>
            <input
              type="text"
              name="district"
              placeholder="Мисалы: Ленинский район"
              value={delivery.district}
              onChange={update}
            />
          </>
        )}

        <div className="delivery-summary">
          <span>Жеткирүү баасы:</span>
          <b>{delivery.type === "pickup" ? "0" : delivery.price} сом</b>
        </div>
      </div>
    </div>
  );
};

export default Delivery;