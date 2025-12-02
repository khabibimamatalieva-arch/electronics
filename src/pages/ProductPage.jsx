import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/product.css"

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [cart, setCart] = useState([]);

  // APIдан товарды алуу
  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));

    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);

  }, [id]);


  // Лайк басуу (API PATCH)
  const toggleLike = async () => {
    await fetch(`http://localhost:5000/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liked: !product.liked })
    });

    setProduct(prev => ({ ...prev, liked: !prev.liked }));
  };


  // Себетке кошуу
  const addToCart = () => {
    const exists = cart.find((item) => item.id === product.id);

    let updated;
    if (exists) {
      updated = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    } else {
      updated = [...cart, { ...product, qty: 1 }];
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };


  if (!product) return <p style={{ padding: 20 }}>Загрузка...</p>;

  return (
    <div className="product-page">

      {/* сүрөт */}
      <div className="image-box">
        <img src={product.image} alt={product.name} />
        <button className="like-btn" onClick={toggleLike}>
          {product.liked ? "❤️" : "🤍"}
        </button>
      </div>

      {/* маалымат */}
      <div className="info">
        <h1>{product.name}</h1>

        <div className="price-row">
          <span className="price">{product.price} c</span>
          {product.oldPrice && (
            <span className="old-price">{product.oldPrice} c</span>
          )}
        </div>

        <button className="cart-btn" onClick={addToCart}>
          Себетке кошуу
        </button>
      </div>

    </div>
  );
};

export default ProductPage;