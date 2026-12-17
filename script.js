const products = [
{ id: 1, name: "Класически бургер", category: "Бургери", price: 5.50, emoji: "🍔", description: "Сочно кюфте, свежа салата и сос." },
{ id: 2, name: "Чийзбургер", category: "Бургери", price: 6.20, emoji: "🍔", description: "Бургер с разтопен кашкавал." },
{ id: 3, name: "Пеперони", category: "Пици", price: 8.50, emoji: "🍕", description: "Пица с доматен сос и пеперони." },
{ id: 4, name: "Маргарита", category: "Пици", price: 7.50, emoji: "🍕", description: "Класическа пица с домати и сирене." },
{ id: 5, name: "Клуб сандвич", category: "Сандвичи", price: 5.90, emoji: "🥪", description: "Вкусен сандвич с пилешко месо." },
{ id: 6, name: "Картофки", category: "Картофки", price: 3.20, emoji: "🍟", description: "Хрупкави златисти картофки." },
{ id: 7, name: "Кола", category: "Напитки", price: 2.00, emoji: "🥤", description: "Студена освежаваща напитка." },
{ id: 8, name: "Лимонада", category: "Напитки", price: 2.50, emoji: "🍋", description: "Свежа лимонада." },
{ id: 9, name: "Шоколадова торта", category: "Десерти", price: 4.50, emoji: "🍰", description: "Нежен шоколадов десерт." }
];

let cart = [];
let currentCategory = "Всички";

function formatPrice(price) {
return price.toFixed(2) + " €";
}

function renderProducts() {
const container = document.getElementById("products");
const search = document.getElementById("search").value.toLowerCase();

const filtered = products.filter(product => {
const matchesCategory =
currentCategory === "Всички" ||
product.category === currentCategory;

const matchesSearch =
product.name.toLowerCase().includes(search);

return matchesCategory && matchesSearch;
});

if (filtered.length === 0) {
container.innerHTML = "<p>Няма намерени продукти.</p>";
return;
}

container.innerHTML = filtered.map(product => `
<div class="product-card">
<div class="product-image">${product.emoji}</div>
<h3>${product.name}</h3>
<p>${product.description}</p>

<div class="product-bottom">
<span class="price">${formatPrice(product.price)}</span>
<button class="add-button" onclick="addToCart(${product.id})">
+ Добави
</button>
</div>
</div>
`).join("");
}

function filterCategory(category, button) {
currentCategory = category;

document.querySelectorAll(".category").forEach(btn => {
btn.classList.remove("active");
});

button.classList.add("active");
renderProducts();
}

function addToCart(id) {
const product = products.find(item => item.id === id);
const existing = cart.find(item => item.id === id);

if (existing) {
existing.quantity++;
} else {
cart.push({ ...product, quantity: 1 });
}

updateCart();
}

function removeFromCart(id) {
cart = cart.filter(item => item.id !== id);
updateCart();
}

function updateCart() {
const container = document.getElementById("cart-items");
const count = cart.reduce((sum, item) => sum + item.quantity, 0);

document.getElementById("cart-count").textContent = count;

container.innerHTML = cart.length
? cart.map(item => `
<div class="cart-item">
<div>
<strong>${item.name}</strong>
<p>${item.quantity} × ${formatPrice(item.price)}</p>
</div>
<button onclick="removeFromCart(${item.id})">Премахни</button>
</div>
`).join("")
: "<p>Количката е празна.</p>";

const total = cart.reduce(
(sum, item) => sum + item.price * item.quantity, 0
);

document.getElementById("cart-total").textContent = formatPrice(total);
}

function toggleCart() {
document.getElementById("cart-panel").classList.toggle("open");
document.getElementById("cart-overlay").classList.toggle("open");
}

function checkout() {
if (cart.length === 0) {
alert("Първо добави продукт в количката!");
return;
}

document.getElementById("order-modal").classList.add("show");
}

function closeCheckout() {
document.getElementById("order-modal").classList.remove("show");
}

document.getElementById("delivery").addEventListener("change", function () {
const address = document.getElementById("address");

address.required = this.value === "Доставка";
address.style.display = this.value === "Доставка" ? "block" : "none";
});

document.getElementById("order-form").addEventListener("submit", function(event) {
event.preventDefault();

if (cart.length === 0) {
alert("Количката е празна!");
closeCheckout();
return;
}

const name = document.getElementById("customer-name").value;
const phone = document.getElementById("customer-phone").value;
const delivery = document.getElementById("delivery").value;
const address = document.getElementById("address").value;

const total = cart.reduce(
(sum, item) => sum + item.price * item.quantity, 0
);

alert(
"Благодарим за поръчката, " + name + "!\n" +
"Телефон: " + phone + "\n" +
"Получаване: " + delivery + "\n" +
(delivery === "Доставка" ? "Адрес: " + address + "\n" : "") +
"Общо: " + formatPrice(total) +
"\n\nТова е демонстрационна поръчка."
);

cart = [];
updateCart();
closeCheckout();
document.getElementById("order-form").reset();
document.getElementById("address").style.display = "block";
toggleCart();
});

renderProducts();
updateCart();

