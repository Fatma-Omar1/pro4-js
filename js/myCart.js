const cart = document.querySelector(".cartp");
const priceDiv = document.querySelector(".total-price");
const fav = document.querySelector(".favp");
document.querySelector(".cart").style.display="none"
function renderCart(cartArray) {
  cart.innerHTML = ""; 
  let totalPrice = 0;

  cartArray.forEach(item => {
    totalPrice += Number(item.price.replace(/[^0-9.]/g, "")) * item.count;
    cart.innerHTML += `
      <div class="d-flex justify-content-between col-6 p-2">
        <img src="${item.url}" class="w-25" alt="${item.title}">
        <div class="disc text-center mt-3">
          <h2 style= "color: #9CC7D8">${item.title}</h2>
          <p>category: ${item.category}</p>
          <p>price: ${item.price}</p>
          <div class="d-flex num">
            <span class="plus" onclick="increment('${item.id}')">+</span>
            <span class="counter" id="counter-${item.id}">${item.count}</span>
            <span class="plus" onclick="decrement('${item.id}')">-</span>
          </div>
        </div>
        <button onClick="removeFromCart('${item.id}')" class="mbtn h-25 mt-auto">remove from cart</button>
      </div>
    `;
  });

  priceDiv.innerHTML = `Total Price: ${totalPrice}`;
}

function increment(id) {
  let cartArray = JSON.parse(localStorage.getItem("cartProducts")) || [];
  let item = cartArray.find(item => item.id == id);
  if (item) {
    item.count++;
    localStorage.setItem("cartProducts", JSON.stringify(cartArray));
    renderCart(cartArray);
  }
}

function decrement(id) {
  let cartArray = JSON.parse(localStorage.getItem("cartProducts")) || [];
  let item = cartArray.find(item => item.id == id);

  if (item) {
    item.count--;

    if (item.count <= 0) {
      // remove item completely if count is 0
      cartArray = cartArray.filter(product => product.id != id);
    }
  }

  localStorage.setItem("cartProducts", JSON.stringify(cartArray));
  renderCart(cartArray);
}

function removeFromCart(id) {
  let cartArray = JSON.parse(localStorage.getItem("cartProducts")) || [];
  cartArray = cartArray.filter(item => item.id != id);
  localStorage.setItem("cartProducts", JSON.stringify(cartArray));
  renderCart(cartArray);
}

// Initial render
let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];
renderCart(cartProducts);

function renderFav(favArray) {
  fav.innerHTML = ""; 
  favArray.forEach(item => {
    fav.innerHTML += `
      <div class="col-4 my-card mb-5">
        <img src="${item.url}" class="w-100" alt="${item.title}">
        <div class="disc text-center mt-3">
          <h2 style= "color: #9CC7D8">${item.title}</h2>
          <p>price: ${item.price}</p>
          <p>category: ${item.category}</p>
          <i class="fa fa-heart fs-3" onclick="delFav('${item.id}')"></i>
        </div>
      </div>
    `;
  });
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fa-heart").forEach(heart => {
    heart.style.color = "red";
  });
});

function delFav(id) {
  let favArray = JSON.parse(localStorage.getItem("favProducts")) || [];
  favArray = favArray.filter(item => item.id != id);
  localStorage.setItem("favProducts", JSON.stringify(favArray));
  renderFav(favArray);
}

// Initial render for favorites
let favArray = JSON.parse(localStorage.getItem("favProducts")) || [];
renderFav(favArray);