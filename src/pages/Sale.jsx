import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Sale.css";

const Sale = () => {
  const [sales, setSales] = useState([]);

  useEffect(() => {
 
    fetch("http://localhost:5000/sales")
      .then(res => res.json())
      .then(data => setSales(data));

    const demoSales = [
      {
        id: 1,
        title: "Samsung Galaxy S23",
        oldPrice: 80000,
        newPrice: 75000,
        img: "/images/samsung_s23.jpg",
      },
      {
        id: 2,
        title: "Apple iPhone 15",
        oldPrice: 120000,
        newPrice: 115000,
        img: "/images/iphone_15.jpg",
      },
      {
        id: 3,
        title: "Xiaomi Redmi Note 13",
        oldPrice: 35000,
        newPrice: 33000,
        img: "/images/redmi_note13.jpg",
      },
    ];

    setSales(demoSales);
  }, []);

  return (
    <div className="sale-page">
      <h1>Акциялар</h1>
      <div className="sale-container">
        {sales.map((item) => (
          <div className="sale-card" key={item.id}>
            <img src={item.img} alt={item.title} />
            <h2>{item.title}</h2>
            <div className="sale-prices">
              <span className="old-price">{item.oldPrice} сом</span>
              <span className="new-price">{item.newPrice} сом</span>
            </div>
            <button> <button className="blok"><Link to="/cart" className="icon-link">
            заказ</Link></button></button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sale;
