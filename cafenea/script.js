let cart = [];
let total = 0;

function buyProduct(productName, price){

  cart.push({
    name: productName,
    price: price
  });

  updateCart();

  alert(productName + " a fost adăugat în coș!");

}

function updateCart(){

  const cartItems = document.getElementById("cart-items");

  const cartCount = document.getElementById("cart-count");

  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  total = 0;

  cart.forEach((item, index) => {

    total += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">

        <div>
          <strong>${item.name}</strong><br>
          ${item.price} RON
        </div>

        <button onclick="removeFromCart(${index})" class="remove-btn">
          ✖
        </button>

      </div>
    `;

  });

  cartCount.innerText = cart.length;

  cartTotal.innerText = total;

}

function removeFromCart(index){

  cart.splice(index, 1);

  updateCart();

}

function toggleCart(){

  document
    .getElementById("cart-dropdown")
    .classList.toggle("active");

}

const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", function(){

  if(cart.length === 0){

    alert("Coșul este gol!");

    return;

  }

  alert(
    "Comanda ta a fost înregistrată! 📦\n\n" +
    "În scurt timp vei primi pe email toate detaliile pentru factură și finalizarea comenzii.\n\n" +
    "Mulțumim că ai ales Morning Cup Studio ☕"
  );

});

const form = document.querySelector("form");

form.addEventListener("submit", function(event){

  event.preventDefault();

  alert("Am înregistrat mesajul tău! Revenim cu un răspuns pe email cât mai curând.");

  form.reset();

});