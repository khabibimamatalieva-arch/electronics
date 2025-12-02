import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Favorites.css";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);
  const addToFavorites = (product) => {
  let saved = JSON.parse(localStorage.getItem("favorites")) || [];
  const exists = saved.find((p) => p.id === product.id);

  if (!exists) {
    saved.push(product);
    localStorage.setItem("favorites", JSON.stringify(saved));
  }
};

  const removeFavorite = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="favorites-page">
      <h2>Избранные товары</h2>

      {favorites.length === 0 ? (
        <p className="empty">Избранные товарлар жок 😔</p>
      ) : (
        <div className="fav-list">
          {favorites.map((item) => (
            <div className="fav-card" key={item.id}>
              <img src={item.image} alt={item.title} />

              <h3>{item.title}</h3>
              <p className="price">{item.price} cом</p>

              <div className="fav-buttons">
                <Link to={`/product/${item.id}`} className="view-btn">
                  Просмотр
                </Link>

                <button
                  className="remove-btn"
                  onClick={() => removeFavorite(item.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;