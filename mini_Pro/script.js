const API="https://fakestoreapi.com/products";

const productContainer=document.getElementById("products");
const search=document.getElementById("search");
const category=document.getElementById("category");
const count=document.getElementById("count");

let allProducts=[];

fetch(API)

.then(response=>response.json())

.then(data=>{

allProducts=data;

displayProducts(allProducts);

})

.catch(()=>{

productContainer.innerHTML=`

<div class="error">

<h2>❌ Unable to Load Products</h2>

<p>Please try again later.</p>

</div>

`;

});

function displayProducts(products){

count.innerHTML=`Total Products : ${products.length}`;

productContainer.innerHTML="";

products.forEach(product=>{

productContainer.innerHTML+=`

<div class="card">

<img src="${product.image}">

<h3>${product.title}</h3>

<p><b>Category :</b> ${product.category}</p>

<p><b>Price :</b> $${product.price}</p>

<p><b>Rating :</b> ⭐ ${product.rating.rate}</p>

<button onclick="buyProduct('${product.title}')">
Buy Now
</button>

</div>

`;

});

}

function filterProducts(){

let keyword=search.value.toLowerCase();

let selectedCategory=category.value;

let filtered=allProducts.filter(product=>{

let matchTitle=product.title
.toLowerCase()
.includes(keyword);

let matchCategory=

selectedCategory==="all"

||

product.category===selectedCategory;

return matchTitle && matchCategory;

});

displayProducts(filtered);

}

search.addEventListener("keyup",filterProducts);

category.addEventListener("change",filterProducts);

function buyProduct(name){

alert(`${name}\n\nOrder Placed Successfully.`);

}