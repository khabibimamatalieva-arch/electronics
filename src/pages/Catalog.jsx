import { useEffect, useState } from "react";
import top from "../assets/top.png"
import top2 from "../assets/top2.png"
import top1 from "../assets/top1.png"
import top3 from "../assets/top3.png"
import top5 from "../assets/top5.png"
import top4 from "../assets/top4.png"
import SEO from "../assets/SEO.png"
import SEO1 from "../assets/SEO1.png"



const Catalog = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  return (
    <div className="catalog-page">
      <h1>Категориялар</h1>

      <div className="catalog-grid">
        {categories.map(cat => (
          <div key={cat.id} className="catalog-card">
            <img src={cat.image} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
      <div>
        <img src={SEO1} alt="" />
      </div>
      <div>
        <img src={SEO} alt="" />
      </div>
      <div className="blok">
        <img src={top} alt="" />
        <img src={top2} alt="" />
        <img src={top1} alt="" />
        <img src={top5} alt="" />
        <img src={top3} alt="" />
        <img src={top4} alt="" />
      </div>
    </div>
  );
};

export default Catalog;