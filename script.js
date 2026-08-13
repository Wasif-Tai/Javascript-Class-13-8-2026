// 4 Main Methods for fetching API
// 1. Get
// 2. Post
// 3. Put
// 4. Delete

// Variable ke 3 scope hote hain
// 1. global , 2. Funtion , 3. block

// Class Practice


let product = document.getElementById("product-container");
let products = [];

let getProducts = () => {
  fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => {
    //   console.log(data);
      products = data;
      listProducts();
    });
};

function getProductInfo(el) {
    // console.log(el.id);
    fetch(`https://fakestoreapi.com/products/${el.id}`)
        .then((response) => response.json())
        .then((product) =>  console.log(product));
}
let listProducts = () => {
  product.innerHTML = "";
  products.forEach((data, index) => {
    // Template literals
    let card = `<div class="product-card" id=${data.id} onclick = getProductInfo(this)>
    <img src="${data.image}" class="product-image"/>
    <h4>${data.title}</h4>
    </div>`;
    product.innerHTML += card;
  });
};

getProducts();
