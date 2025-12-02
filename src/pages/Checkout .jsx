import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Бул керек
import "./Checkout.css";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [deliveryData, setDeliveryData] = useState({
    type: "courier",
    city: "bishkek",
    district: "",
    price: 200,
  });

  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(cartItems);

    const delivery = JSON.parse(localStorage.getItem("delivery")) || {
      type: "courier",
      city: "bishkek",
      district: "",
      price: 200,
    };
    setDeliveryData(delivery);
  }, []);

  const payment = JSON.parse(localStorage.getItem("paymentMethod")) || {};

  const deliveryPrice = deliveryData.type === "pickup" ? 0 : deliveryData.price;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + deliveryPrice;

  return (
    <div className="checkout-page">
      <h2>Оформление заказа</h2>

      <div className="checkout-grid">
        {/* Товары */}
        <div className="checkout-cart">
          <h3>Корзина</h3>
          {cart.length === 0 ? (
            <p>Корзина пуста</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-info">
                  <span className="cart-name">{item.name}</span>
                  <span className="cart-quantity">x{item.quantity}</span>
                </div>
                <b className="cart-price">{item.price * item.quantity} сом</b>
              </div>
            ))
          )}
        </div>

        {/* Сводка */}
        <div className="checkout-summary">
          <h3>Сводка заказа</h3>

          <div className="summary-item">
            <span>Товары:</span>
            <b>{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)} сом</b>
          </div>

          <div className="summary-item">
            <span>Доставка:</span>
            <b>{deliveryPrice} сом</b>
          </div>

          <div className="summary-item total">
            <span>Общая сумма:</span>Оплатить заказ
            <b>{total} сом</b>
          </div>

          <button className="btn primary"><Link to="/payment" className="icon-link">
          Оплата
          </Link></button>
        </div>
      </div>

      {/* Информация о доставке */}
      <div className="checkout-delivery">
        <h3>Информация о доставке</h3>
        <p>
          Тип доставки: <b>{deliveryData.type === "courier" ? "Курьер" : "Самовывоз"}</b>
        </p>
        {deliveryData.type === "courier" && (
          <>
            <p>
              Город: <b>{deliveryData.city === "bishkek" ? "Бишкек" : "Область"}</b>
            </p>
            <p>
              Район / Адрес: <b>{deliveryData.district || "-"}</b>
            </p>
          </>
        )}
      </div>
      <div className="summary-item">
  <button className="btn primary"><Link to="/payment" className="icon-link">
          Оплата
          </Link></button>
  <b>{payment.method === "cash" ? "Наличные" : "Карта"}</b>
</div>

    </div>
  );
};

export default Checkout;