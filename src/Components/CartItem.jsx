function CartItem({ item, updateCount, deleteItem }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt="" />

      <div className="cart-info">
        <h3>{item.title}</h3>
        <p className="price">{item.price} cом</p>

        <div className="count-box">
          <button onClick={() => updateCount(item, "minus")}>-</button>
          <span>{item.count}</span>
          <button onClick={() => updateCount(item, "plus")}>+</button>
        </div>
      </div>

      <button className="delete-btn" onClick={() => deleteItem(item.id)}>
        ×
      </button>
    </div>
  );
}

export default CartItem;
