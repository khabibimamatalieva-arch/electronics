import React, { useEffect, useState } from "react";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const [orders, setOrders] = useState([]);
  const [editMode, setEditMode] = useState(false);

  // Load profile
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("userProfile"));
    if (saved) setUser(saved);

    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  const saveProfile = () => {
    localStorage.setItem("userProfile", JSON.stringify(user));
    setEditMode(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userProfile");
    localStorage.removeItem("favorites");
    localStorage.removeItem("cart");
    window.location.href = "/";
  };

  return (
    <div className="profile">
      <div className="profile-container">

        <h1 className="profile-title">Личный кабинет</h1>

        {/* Профиль */}
        <div className="profile-card">
          <h2>Профиль</h2>

          {!editMode ? (
            <>
              <p><strong>Аты:</strong> {user.name || "Аты жок"}</p>
              <p><strong>Телефон:</strong> {user.phone || "—"}</p>
              <p><strong>Email:</strong> {user.email || "—"}</p>

              <button className="profile-btn" onClick={() => setEditMode(true)}>
                Өзгөртүү
              </button>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Атың"
                value={user.name}
                onChange={e => setUser({ ...user, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="Телефон"
                value={user.phone}
                onChange={e => setUser({ ...user, phone: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                value={user.email}
                onChange={e => setUser({ ...user, email: e.target.value })}
              />

              <button className="profile-btn save" onClick={saveProfile}>
                Сактоо
              </button>
            </>
          )}
        </div>

        {/* Заказы */}
        <div className="profile-card">
          <h2>Менин заказдарым</h2>

          {orders.length === 0 ? (
            <p className="empty">Заказдар жок.</p>
          ) : (
            <div className="orders-list">
              {orders.map((o, i) => (
                <div key={i} className="order-item">
                  <p><strong>Заказ №{o.id}</strong></p>
                  <p>Товарлар: {o.items.length}</p>
                  <p>Сумма: {o.total} сом</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Избранное */}
        <div className="profile-card">
          <h2>Избранные товарлар</h2>
          <a className="profile-link" href="/favorites">Көрүү</a>
        </div>

        {/* Logout */}
        <button className="logout-btn" onClick={handleLogout}>
          Чыгуу
        </button>

      </div>
    </div>
  );
};

export default Profile;
