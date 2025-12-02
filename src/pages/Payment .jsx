import { useState, useEffect } from "react";
import "./Payment.css";

const Payment = () => {
  const [payment, setPayment] = useState({
    method: "cash",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    localStorage.setItem("paymentMethod", JSON.stringify(payment));
  }, [payment]);

  const update = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="payment-page">
      <h2>Оплата</h2>

      <div className="payment-card">
        <h3>Төлөм түрү</h3>

        <div className="payment-types">
          <label>
            <input
              type="radio"
              name="method"
              value="cash"
              checked={payment.method === "cash"}
              onChange={update}
            />
            Наличные (кабыл алганда төлөйм)
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="card"
              checked={payment.method === "card"}
              onChange={update}
            />
            Карта менен төлөө
          </label>
        </div>

        {payment.method === "card" && (
          <div className="card-form">
            <h3>Карта маалыматы</h3>

            <input
              type="text"
              name="cardNumber"
              placeholder="Карта номери (16 сан)"
              maxLength={16}
              value={payment.cardNumber}
              onChange={update}
            />

            <input
              type="text"
              name="cardName"
              placeholder="Ээси (мисалы: NURBEK U.)"
              value={payment.cardName}
              onChange={update}
            />

            <div className="row">
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                maxLength={5}
                value={payment.expiry}
                onChange={update}
              />

              <input
                type="password"
                name="cvv"
                placeholder="CVV"
                maxLength={3}
                value={payment.cvv}
                onChange={update}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;