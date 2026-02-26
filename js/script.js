document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function(event) {
    event.preventDefault();
  });
});


const productsDiv = document.querySelector(".products");
const searchType = document.getElementById("searchType");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const userDiv = document.querySelector(".user-name")
const userUl =document.querySelector(".user-name ul");
const userData= localStorage.getItem("user");


if (!userData){
     userUl.style.display = "flex";
}
else {
       userUl.style.display = "none";

    const user = JSON.parse(userData);
    userDiv.innerHTML = `
    <div class="user-name">
            <ul class="d-flex">
                <li> <h3>${user.firstName}</h3><li>
                <li class="sbtn cart position-relative" onClick="showProducts()" >
                <a href=""><i class="fa-solid fa-cart-shopping fs-3"></i>
                </a><span class="num-cart">0</span></li>
                <div class="d-none chosenProducts">
                <div class="product-card"></div>
                <a href="mycart.html">view all products</a>
                </div>
                <li onClick=logout() class="sbtn"><a href="register.html">logout</a></li>
            </ul>
        </div>
    `;
}



let items = [

    {id:1, url:"imgs/1.jpeg", title:"black mobile", price:"$500", category:"mobiles"},
    {id:2, url:"imgs/2.jpeg", title:"silver watch", price:"$300", category:"watches"},
    {id:3, url:"imgs/3.jpeg", title:"headphones", price:"$200", category:"electronics"},
    {id:4, url:"imgs/4.jpeg", title:"smart watch", price:"$400", category:"watches"},
    {id:5, url:"imgs/10.jpeg", title:"shoes", price:"$50", category:"shoes"},
    {id:6, url:"imgs/5.jpeg", title:"laptop", price:"$800", category:"laptops"},
    {id:7, url:"imgs/6.jpeg", title:"commode", price:"$100", category:"furniture"},
    {id:8, url:"imgs/7.jpeg", title:"chair", price:"$100", category:"furniture"},
    {id:9, url:"imgs/8.jpeg", title:"white shirt", price:"$50", category:"clothes"},
    {id:10, url:"imgs/9.jpeg", title:"rose shirt", price:"$50", category:"clothes"},
];


function additems(list){
    productsDiv.innerHTML = ""; 
    list.forEach(function(item){
        productsDiv.innerHTML += `
            <div class="col-4 my-card mb-5">
                <img src="${item.url}" class="w-100 " alt="${item.title}">
                <div class="disc text-center mt-3">
                    <h2 style= "color: #9CC7D8">${item.title}</h2>
                    <p>price: ${item.price}</p>
                    <p>category: ${item.category}</p>
                    <i class="fa fa-heart fs-3" onclick="AddFav(this, ${item.id})"></i>
                    <button id="${item.id}" class="addToCart mbtn">Add to cart</button>
                </div>
            </div>`;
    });
}

additems(items);
function search(){
    const type = searchType.value;
    const query = searchInput.value.toLowerCase();

    let filtered = items.filter(item => {
        if (type === "search by name") {
            return item.title.toLowerCase().includes(query);
        } else if (type === "search by category") {
            return item.category.toLowerCase().includes(query);
        }
    });

    additems(filtered);
}

searchBtn.addEventListener("click", () => {
   search();
});

searchInput.addEventListener("input", () => {
   search();
});
const addCartDivs=document.querySelectorAll(".addToCart");
const chosenProducts=document.querySelector(".chosenProducts");
const productCard=document.querySelector(".product-card");

addCartDivs.forEach((div) => {
  div.addEventListener("click", (event) => {
    const id = event.target.id; // product id from button
    let cartArray = JSON.parse(localStorage.getItem("cartProducts")) || [];

    if (event.target.innerHTML === "Add to cart") {
      // ADD ITEM
      event.target.innerHTML = "Delete from cart";
      event.target.style.backgroundColor = "red";

      let chosenItem = items.find(item => item.id == id);
      let existingItem = cartArray.find(item => item.id == id);

      if (existingItem) {
        existingItem.count++;
      } else {
        chosenItem.count = 1;
        cartArray.push(chosenItem);
      }
    } else {
      // REMOVE ITEM
      cartArray = cartArray.filter(item => item.id != id);
      event.target.innerHTML = "Add to cart";
      event.target.style.backgroundColor = "";
    }
    
    localStorage.setItem("cartProducts", JSON.stringify(cartArray));
    renderCart(cartArray); // re-render cart UI
  });
});



function renderCart(cartArray) {
  productCard.innerHTML = ""; // نفرغ الكارت الأول
  let totalCount=0;
  cartArray.forEach(item => {
    let counterId = `counter-${item.id}`;
    productCard.innerHTML += `
      <div class="product1">
        <div class="d-flex justify-content-between">
          <h5 class="title">${item.title}</h5>
          <p class="price">price: ${item.price}</p>
        </div>
        <div class="d-flex num">
          <span class="plus" onclick="increment('${item.id}')">+</span>
          <span class="counter" id="${counterId}">${item.count}</span>
          <span class="plus" onclick="decrement('${item.id}')">-</span>
        </div>
      </div>
    `;
    totalCount+=item.count;
  });
  numCart=totalCount;
  document.querySelector(".num-cart").textContent = numCart;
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


// عند تحميل الصفحة نعرض المنتجات المخزنة
window.onload = function() {
  let cartArray = JSON.parse(localStorage.getItem("cartProducts")) || [];
  renderCart(cartArray);
};

function showProducts(){
chosenProducts.classList.toggle("d-none");
}
function AddFav(element, id) {
  let chosenItem = items.find(item => item.id === id);
  let favArray = JSON.parse(localStorage.getItem("favProducts")) || [];
  const exists = favArray.some(item => item.id === id);

  if (exists) {
    favArray = favArray.filter(item => item.id !== id);
    element.style.color = "";
  } else {

    favArray.push(chosenItem);
    element.style.color = "red"; 
  }
  localStorage.setItem("favProducts", JSON.stringify(favArray));

}
function logout() {
  localStorage.clear();
}