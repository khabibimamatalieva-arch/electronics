import React, { useState, useEffect } from "react";
import { products } from "../utils/data";
import ProductCard from "../Components/ProductCard";
import { load, save } from "../utils/storage";
import "./Home.css";

export default function Home() {
  const [fav, setFav] = useState(load("favorites", []));
  const [cart, setCart] = useState(load("cart", []));

  // Сактоо эффекти
  useEffect(() => save("favorites", fav), [fav]);
  useEffect(() => save("cart", cart), [cart]);

  // Toggle favorite
  const toggleFav = (p) => {
    setFav((prev) => {
      const exists = prev.find((x) => x.id === p.id);
      if (exists) return prev.filter((x) => x.id !== p.id);
      return [...prev, p];
    });
  };

  // Add to cart
  const addCart = (p) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === p.id);
      if (found) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...p, qty: 1 }];
    });
  };

  // Toggle like backend
  const toggleLike = async (id, liked) => {
    await fetch(`http://localhost:5000/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liked: !liked }),
    });
  };

  return (
    <div>
      <h1>Главная</h1>
      <p>Салам! Бул жерде сунушталган жаңылыктар жана популярдуу товарлар көрсөтүлөт.</p>

      <div className="grid" style={{ marginTop: 12 }}>
        {products.map((p) => (
          <ProductCard
            key={p.id} // ✅ уникалдуу key
            product={p}
            onToggleFav={toggleFav}
            onAddCart={addCart}
            isFav={!!fav.find((x) => x.id === p.id)}
          />
        ))}
      </div>
    </div>
  );
}
