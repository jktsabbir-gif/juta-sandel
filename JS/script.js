
// ============================
// IMAGE SLIDER
// ============================

const images = [
  "image/slaidshow1.jpg",
  "image/slaidshow2.jpg",
  "image/slaidshow3.jpg",
  "image/slaidshow4.jpg"
];

let sliderIndex = 0;

setInterval(() => {

  sliderIndex++;

  if(sliderIndex >= images.length){
    sliderIndex = 0;
  }

  document.getElementById("slide-image").src = images[sliderIndex];

}, 3000);



// ============================
// PRODUCTS MAP (IMPORTANT)
// ============================

const products = {
  loto: lotoproducts,
  apex: apexproducts,
  bata: bataproducts,
  local:localproducts,
};



// ============================
// SHOW BRAND PRODUCTS
// ============================

function showBrand(brandName){

  const container = document.getElementById("product-container");

  container.innerHTML = "";

  const data = products[brandName];

  if(!data){
    console.log("Brand not found:", brandName);
    return;
  }

  data.forEach(product => {

    container.innerHTML += `
      <div class="card">

        <img src="${product.image}">

        <div class="card-content">

          <h3>${product.name}</h3>

          <div class="price-cart">

            <p class="price">${product.price}</p>

            <button class="add-btn"
            onclick="addToCart('${product.name}')">
              Add Cart
            </button>

          </div>

        </div>

      </div>
    `;

  });

}



// ============================
// CART SYSTEM
// ============================

let cartCount = 0;
let cartItems = [];

function addToCart(productName){

  let found = null;

  for(let key in products){
    found = products[key].find(p => p.name === productName);
    if(found) break;
  }

  if(!found) return;

  cartItems.push(found);

  cartCount++;

  document.getElementById("cart-count").innerText = cartCount;

  document.getElementById("cart-sidebar").classList.add("active");

  renderCart();
}



// ============================
// RENDER CART
// ============================
function renderCart(){

  const box = document.getElementById("cart-items");

  box.innerHTML = "";



  // যদি cart empty হয়
  if(cartItems.length === 0){

    box.innerHTML = `
      <p style="text-align:center; padding:20px;">
        Cart is empty
      </p>
    `;

    // order form hide
    document.querySelector(".order-form").style.display = "none";

    return;
  }



  // cart items show
  cartItems.forEach((item, index) => {

    box.innerHTML += `
      <div class="cart-item">

        <img src="${item.image}">

        <div class="cart-info">

          <h4>${item.name}</h4>

          <p>${item.price}</p>

          <button class="remove-btn"
          onclick="removeItem(${index})">
            Remove
          </button>

        </div>

      </div>
    `;

  });



  // order form show
  document.querySelector(".order-form").style.display = "flex";
}



// ============================
// REMOVE ITEM
// ============================

function removeItem(index){

  cartItems.splice(index, 1);

  cartCount = cartItems.length;

  document.getElementById("cart-count").innerText = cartCount;

  renderCart();
}



// ============================
// CART OPEN / CLOSE
// ============================

function openCart(){
  document.getElementById("cart-sidebar").classList.add("active");
}

function closeCart(){
  document.getElementById("cart-sidebar").classList.remove("active");
}



// ============================
// DEFAULT LOAD
// ============================

showBrand("loto");



function sendOrder(){

  const name =
  document.getElementById("customer-name").value;

  const phone =
  document.getElementById("customer-phone").value;

  const email =
  document.getElementById("customer-email").value;



  if(name === "" || phone === "" || email === ""){

    alert("Please fill all information");

    return;
  }



  let orderList = "";

  cartItems.forEach(item => {

    orderList += `
${item.name} - ${item.price}
`;

  });



  const templateParams = {

    customer_name: name,

    customer_phone: phone,

    customer_email: email,

    order_details: orderList

  };



  emailjs.send(

    "service_c0bx63q",

    "template_2xhbk3j",

    templateParams

  )

  .then(function(response){

    alert("Order Sent Successfully!");

  })

  .catch(function(error){

    alert("Failed to Send Order");

    console.log(error);

  });

}