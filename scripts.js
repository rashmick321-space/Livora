const CART_KEY = "decor_cart";


function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}


function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCountBadge();
}


function addToCart(id, name, price) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      name,
      price: Number(price),
      quantity: 1,
    });
  }
  saveCart(cart);
}


function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== id);
  saveCart(cart);
}


function updateQuantity(id, qty) {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.quantity = Math.max(1, qty);
    saveCart(cart);
  }
}


function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}


function updateCartCountBadge() {
  const badge = document.getElementById("cart-count-badge");
  if (!badge) return;
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = count;
}


function renderCartTable() {
  const tbody = document.getElementById("cart-table-body");
  const totalEl = document.getElementById("cart-total");
  if (!tbody || !totalEl) return;

  const cart = getCart();
  tbody.innerHTML = "";

  cart.forEach((item) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.name}</td>
      <td class="text-center">
        <input type="number" min="1" value="${item.quantity}" class="form-control form-control-sm cart-qty-input" data-id="${item.id}">
      </td>
      <td class="text-end">${item.price}</td>
      <td class="text-end">${item.price * item.quantity}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-danger cart-remove-btn" data-id="${item.id}">Remove</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  totalEl.textContent = getCartTotal();
}


function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCountBadge();
  renderCartTable();
}


document.addEventListener("DOMContentLoaded", () => {

  updateCartCountBadge();


  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const name = btn.getAttribute("data-name");
      const price = btn.getAttribute("data-price");
      addToCart(id, name, price);
    });
  });

  
  if (document.getElementById("cart-table-body")) {
    renderCartTable();

   
    document.getElementById("cart-table-body").addEventListener("change", (e) => {
      if (e.target.classList.contains("cart-qty-input")) {
        const id = e.target.getAttribute("data-id");
        const qty = Number(e.target.value) || 1;
        updateQuantity(id, qty);
        renderCartTable();
      }
    });

   
    document.getElementById("cart-table-body").addEventListener("click", (e) => {
      if (e.target.classList.contains("cart-remove-btn")) {
        const id = e.target.getAttribute("data-id");
        removeFromCart(id);
        renderCartTable();
      }
    });

    
    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
         if (confirm("Clear all items from cart?")) {
          clearCart();
         }
      });
    }

    
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        
      });
    }
  }
});
document.getElementById("checkout-btn").addEventListener("click", function () {
  document.getElementById("thankyou-overlay").classList.remove("d-none");
});

document.getElementById("continue-shopping-btn").addEventListener("click", function () {

  localStorage.removeItem("clear-cart-btn");

  saveCart([]);


  window.location.href = "index.html";
});