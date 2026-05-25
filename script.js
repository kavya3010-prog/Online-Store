let products=[

{
id:1,
name:"Laptop",
price:50000
},

{
id:2,
name:"Phone",
price:25000
},

{
id:3,
name:"Headphones",
price:2000
}

];

if(document.getElementById("products")){

displayProducts();

}

function displayProducts(){

let output="";

products.forEach(product=>{

output+=`

<div class="card">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick=
"addToCart(${product.id})">

Add To Cart

</button>

</div>

`;

});

document.getElementById(
"products").innerHTML=output;

}

function addToCart(id){

let cart=
JSON.parse(
localStorage.getItem("cart")
) || [];

let item=
products.find(
p=>p.id===id
);

cart.push(item);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added to cart");

}

if(document.getElementById(
"cartItems")){

showCart();

}

function showCart(){

let cart=
JSON.parse(
localStorage.getItem(
"cart"
)) || [];

let output="";

let total=0;

cart.forEach(item=>{

output+=`

<p>

${item.name}

₹${item.price}

</p>

`;

total+=item.price;

});

document.getElementById(
"cartItems"
).innerHTML=output;

document.getElementById(
"total"
).innerHTML=
"Total: ₹"+total;

}

function login(){

let user=
document.getElementById(
"username"
).value;

alert(
"Welcome "+user
);

window.location=
"index.html";

}

function placeOrder(){

alert(
"Order placed successfully"
);

localStorage.removeItem(
"cart"
);

window.location=
"index.html";

}