import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/category.css"

const CategoryProducts = () => {
  const { id } = useParams();           // категория ID
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);

  // категория маалыматты алуу
  useEffect(() => {
    fetch(`http://localhost:5000/categories/${id}`)
      .then(res => res.json())
      .then(data => setCategory(data));
  }, [id]);

  // товарлар тизмеси
  useEffect(() => {
    fetch(`http://localhost:5000/products?categoryId=${id}`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [id]);


  // лайк менен иштөө
  const toggleLike = async (product) => {
    await fetch(`http://localhost:5000/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liked: !product.liked })
    });

    // UI жаңылоо
    setProducts(prev =>
      prev.map(p => (p.id === product.id ? { ...p, liked: !p.liked } : p))
    );
  };


  if (!category) return <p style={{ padding: 20 }}>Загрузка...</p>;

  return (
    <div className="category-products">

      <h1 className="cat-title">{category.name}</h1>

      <div className="products-grid">
        {products.map(item => (
          <div className="product-card" key={item.id}>
            
            <button
              className="like-btn"
              onClick={() => toggleLike(item)}
            >
              {item.liked ? "❤️" : "🤍"}
            </button>

            <Link to={`/product/${item.id}`}>
              <img src={item.image} alt={item.name} />
              <p className="name">{item.name}</p>
            </Link>

            <div className="price-box">
              <span className="price">{item.price} c</span>
              {item.oldPrice && (
                <span className="old-price">{item.oldPrice} c</span>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;