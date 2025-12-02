const API_URL = "http://localhost:5000/products";

// Бардык продукттарды алуу
export const getProducts = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// Бир продукттун маалыматын алуу
export const getProductById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

// Лайк (избранное) өзгөртүү
export const toggleLike = async (id, liked) => {
  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ liked: !liked }),
  });
};

// Корзина үчүн mock localStorage колдонулат
export const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const exists = cart.find((p) => p.id === product.id);
  if (exists) {
    exists.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
};