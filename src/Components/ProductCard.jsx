import React from "react";

export default function ProductCard({ product, onToggleFav, onAddCart, isFav }) {
  return (
    <div className="product-card">
      <div className="fav-icon" onClick={() => onToggleFav(product)}>
        {isFav ? "❤️" : "🤍"}
      </div>

      <img src={product.img} alt={product.title} />

      <div className="title">{product.title}</div>

      <div className="price-box">
        <div className="price">${product.price}</div>
        <div className="old-price">${product.oldPrice}</div>
      </div>

      <div className="card-buttons">
        <button className="btn-add" onClick={() => onAddCart(product)}>
          Корзина
        </button>

        <button className="btn-fav" onClick={() => onToggleFav(product)}>
          {isFav ? "Убрать" : "В избранное"}
        </button>
      </div>
    </div>
  );
}
