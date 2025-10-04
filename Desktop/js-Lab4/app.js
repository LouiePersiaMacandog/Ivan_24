// PROBLEM 1: ARRAYS
// The inventory array stores the list of products.
// Each product is an object with name, quantity, and price.
let inventory = [
  { name: "Green Cross Pure Care 125g Bar Soap", qty: 10, price: 46 },
  { name: "Silka Papaya Soap Bar", qty: 50, price: 35 },
  { name: "Safeguard Lemon Fresh Bar Soap", qty: 20, price: 51 },
  { name: "Kojie-san", qty: 5, price: 23 },
  { name: "Dove", qty: 25, price: 97 },
];

// PROBLEM 2: OBJECTS
// The cart object represents the shopping cart in this system.
// It has properties (items) and methods (add, checkout).
// This helped me learn how to use objects to group data and related actions.
let cart = {
  items: [], // stores the products added to the cart
  // add() - adds an item from the inventory to the cart
  // Learning: Demonstrates validation, object methods, and updating array data.
  add(product, amount) {
    if (amount > product.qty) {
      alert("Not enough stock for " + product.name);
      return false;
    }
    product.qty -= amount; // reduce available stock
    this.items.push({ name: product.name, qty: amount, price: product.price });
    console.log("Added to cart:", product.name);
    return true;
  },

  // checkout() - calculates subtotal, tax, and discount, then displays the report
  // Learning: Demonstrates calculations, loops, and string concatenation.
  checkout() {
    let subtotal = this.items.reduce((sum, i) => sum + i.qty * i.price, 0);
    let tax = subtotal * 0.12;
    let discount = subtotal > 5000 ? subtotal * 0.1 : 0; // 10% discount if over ₱5000
    let total = subtotal + tax - discount;

    let report = "Checkout Report:\n";
    this.items.forEach(
      (i) => (report += `- ${i.name} x${i.qty} @ ₱${i.price}\n`)
    );
    report += `Subtotal: ₱${subtotal.toFixed(2)}\nTax: ₱${tax.toFixed(2)}\n`;
    if (discount > 0) report += `Discount (10%): -₱${discount.toFixed(2)}\n`;
    report += `Total: ₱${total.toFixed(2)}`;

    alert(report);
    this.items = []; // clear cart
    updateSummary();
    showInventory();
  },
};

// PROBLEM 1: CRUD OPERATIONS
// addItem() - adds a new product to the inventory
// Learning: Demonstrates how to capture user input and push it into an array.
function addItem() {
  let n = document.getElementById("name").value.trim();
  let q = parseInt(document.getElementById("qty").value);
  let p = parseFloat(document.getElementById("price").value);

  if (!n || q <= 0 || p <= 0) {
    alert("Invalid input!");
    return;
  }

  inventory.push({ name: n, qty: q, price: p });
  console.log("Added new item:", n);
  showInventory();

  // clear input fields after adding
  document.getElementById("name").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("price").value = "";
}

// searchItem() - finds items by keyword (case-insensitive)
// Learning: Demonstrates array filtering and string methods.
function searchItem() {
  let key = search.value.toLowerCase();
  let results = inventory.filter((i) => i.name.toLowerCase().includes(key));
  showInventory(results);
}

// filterLow() - shows only items with low stock (below 5)
// Learning: Demonstrates filtering with conditional logic.
function filterLow() {
  let low = inventory.filter((i) => i.qty < 5);
  showInventory(low);
}

// sortPrice() - sorts the list by price (ascending or descending)
// Learning: Demonstrates sorting arrays and toggling direction.
let sortDir = 1;
function sortPrice() {
  inventory.sort((a, b) => sortDir * (a.price - b.price));
  sortDir *= -1; // toggle asc/desc
  showInventory();
}

// sortName() - sorts the list alphabetically by product name
// Learning: Demonstrates sorting strings using localeCompare().
function sortName() {
  inventory.sort((a, b) => a.name.localeCompare(b.name));
  showInventory();
}

// resetAll() - clears all inventory and cart data
// Learning: Demonstrates confirm() dialog and resetting arrays.
function resetAll() {
  if (confirm("Clear all data?")) {
    inventory = [];
    cart.items = [];
    showInventory();
    updateSummary();
  }
}

// PROBLEM 2: CART ACTIONS
// addToCart() - adds selected items to the cart
// Learning: Demonstrates working with checkboxes and connecting arrays and objects.
function addToCart() {
  let boxes = document.querySelectorAll("input[type=checkbox]:checked");
  if (boxes.length == 0) return alert("Select at least one item!");

  boxes.forEach((b) => {
    let item = inventory.find((i) => i.name === b.value);
    let ask = parseInt(prompt(`Qty for ${item.name} (Stock: ${item.qty}):`, 1));
    if (ask > 0) cart.add(item, ask);
  });
  showInventory();
  updateSummary();
}

// checkout() - triggers the cart's checkout process
// Learning: Demonstrates how object methods are called from outside the object.
function checkout() {
  if (cart.items.length === 0) return alert("Cart is empty!");
  cart.checkout();
}

// PROBLEM 3: DOM MANIPULATION
// showInventory() - displays all inventory items dynamically in the webpage
// Learning: Demonstrates how to generate HTML elements using JavaScript.
function showInventory(list = inventory) {
  let div = document.getElementById("list");
  div.innerHTML = "";
  list.forEach((item) => {
    let style = item.qty === 0 ? "out" : item.qty < 5 ? "low" : "";
    div.innerHTML += `
      <div class="card ${style}">
        <input type="checkbox" value="${item.name}">
        <b>${item.name}</b> — Stock: ${item.qty}, ₱${item.price}
      </div>`;
  });
  updateSummary();
}

// updateSummary() - updates low stock count and cart total
// Learning: Demonstrates dynamic text updates using DOM methods.
function updateSummary() {
  let lowCount = inventory.filter((i) => i.qty < 5).length;
  let cartTotal = cart.items.reduce((s, i) => s + i.qty * i.price, 0);
  document.getElementById(
    "summary"
  ).innerText = `Low Stock Items: ${lowCount} | Cart Total: ₱${cartTotal.toFixed(
    2
  )}`;
}

// showInventory() - called at page load to display initial data
// Learning: Initializes the app when the webpage starts.
showInventory();
