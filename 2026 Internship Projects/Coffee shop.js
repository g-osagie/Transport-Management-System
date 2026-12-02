// 1. Drinks
const menuItems = [
  { id: 1, name: "𝓒𝓪𝓹𝓹𝓾𝓬𝓬𝓲𝓷𝓸", price: 3500, desc: "Bold coffee meets smooth milk in perfect, delicious harmony."},
  { id: 2, name: "𝓔𝓼𝓹𝓻𝓮𝓼𝓼𝓸", price: 2000, desc: "The ultimate wake-up call for your soul." },
  { id: 3, name: "𝓞𝓪𝓽 𝓜𝓲𝓵𝓴 𝓛𝓪𝓽𝓽𝓮", price: 5000, desc: "Pure comfort served warm (or over ice)." },
  { id: 4, name: "𝓒𝓸𝓵𝓭 𝓑𝓻𝓮𝔀", price: 4500, desc: "Deep roasted notes with a naturally sweet, silky sip." },
  { id: 5, name: "𝓘𝓬𝓮𝓭 𝓒𝓸𝓯𝓯𝓮𝓮", price: 3750, desc: "Bold coffee balanced with a splash of milk and clinking ice cubes." },
  { id: 6, name: "𝓐𝓶𝓮𝓻𝓲𝓬𝓪𝓷𝓸", price: 3750, desc: "No sugarcoating, no fuss—just pure focus." },
];

// 2. Snacks — ids continue from 7 so they never collide with menuItems ids
const snacksItems = [
  { id: 7,  name: "𝓕𝓻𝓮𝓷𝓬𝓱 𝓽𝓸𝓪𝓼𝓽", price: 2000, desc: "Rich, buttery, and subtly spiced with a delicate caramelized crust."},
  { id: 8,  name: "𝓒𝓲𝓷𝓷𝓪𝓶𝓸𝓷 𝓡𝓸𝓵𝓵𝓼", price: 1500, desc: "The irresistible smell of fresh cinnamon that instantly lifts your mood." },
  { id: 9,  name: "𝓑𝓪𝓷𝓪𝓷𝓪 𝓑𝓻𝓮𝓪𝓭", price: 3500, desc: "Warm vanilla notes, sweet caramelized banana, and optional toasted walnuts." },
  { id: 10, name: "𝓒𝓸𝓻𝓷 𝓑𝓻𝓮𝓪𝓭", price: 3900, desc: "Nostalgic, hearty sweetness that feels like home." },
  { id: 11, name: "𝓒𝓾𝓹𝓬𝓪𝓴𝓮𝓼", price: 700, desc: "Perfectly portioned perfection with a soft crumb and decadent topping." },
  { id: 12, name: "𝓑𝓾𝓽𝓽𝓮𝓻 𝓒𝓻𝓸𝓲𝓼𝓼𝓪𝓷𝓽𝓼", price: 1500, desc: "Warm, rich, and so perfectly laminated you can taste every single layer." },
];

// Everything lives in one cart, since there's only one cart panel in the UI
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 3. Render Drinks Cards dynamically
function renderMenu() {
  const menuContainer = document.getElementById("menu-grid");
  menuContainer.innerHTML = menuItems.map(item => `
    <div class="card">
      <div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="card-footer">
        <strong>#${item.price.toFixed(2)}</strong>
        <button class="add-btn" onclick="addToCart(${item.id})">Add</button>
      </div>
    </div>
  `).join("");
}

// 4. Render Snacks Cards dynamically
function renderSnacks() {
  const snacksbox = document.getElementById("snacks-grid");
  snacksbox.innerHTML = snacksItems.map(thing => `
    <div class="thing">
      <div>
        <h3>${thing.name}</h3>
        <p>${thing.desc}</p>
      </div>
      <div class="thing-footer">
        <strong>#${thing.price.toFixed(2)}</strong>
        <button class="add-btn" onclick="addToCart(${thing.id})">Add</button>
      </div>
    </div>
  `).join("");
}

// 5. Add Item to Cart — looks up the id in either list, so both
//    drinks and snacks buttons can safely call the same function
function addToCart(id) {
  const product = menuItems.find(p => p.id === id) || snacksItems.find(p => p.id === id);
  if (!product) return;

  const existingIndex = cart.findIndex(c => c.id === id);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveAndUpdateCart();
}

// 6. Update UI & LocalStorage
function saveAndUpdateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update badge count
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("cart-count").innerText = count;

  // Render items inside panel
  const itemsContainer = document.getElementById("cart-items");
  if (cart.length === 0) {
    itemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div>#${item.price.toFixed(2)} x ${item.quantity}</div>
        </div>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `).join("");
  }

  // Calculate Total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById("cart-total").innerText = `#${total.toFixed(2)}`;
}

// 7. Remove Item
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveAndUpdateCart();
}

// 8. Toggle Cart Drawer Visibility
function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
}

// 9. Checkout Action
function checkout() {
  if (cart.length === 0) return alert("Your cart is empty!");
  alert("Order submitted! Thank you.");
  cart = [];
  saveAndUpdateCart();
  toggleCart();
}

// Initial render calls
renderMenu();
renderSnacks();
saveAndUpdateCart();