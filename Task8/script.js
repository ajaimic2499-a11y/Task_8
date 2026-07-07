const api = "https://fakestoreapi.com/products";

const productsDiv = document.getElementById("products");
const count = document.getElementById("count");
const search = document.getElementById("search");

let products = [];

fetch(api)
.then(res => res.json())
.then(data => {

    products = data;

    // Task 1
    count.innerHTML = `Total Products : ${products.length}`;

    display(products);

})
.catch(error=>{

    // Task 19

    productsDiv.innerHTML=`
    <div class="error">
    ❌ Unable to Load Products <br><br>
    Please try again later.
    </div>
    `;

});

function display(items){

    productsDiv.innerHTML="";

    items.forEach((product,index)=>{

        productsDiv.innerHTML+=`

        <div class="card">

        <!-- Task 14 -->
        <h4>Product ${index+1}</h4>

        <!-- Task 2 -->
        <h3>${product.title}</h3>

        <!-- Uncomment for image -->
        <!--
        <img src="${product.image}">
        -->

        <!-- Task 5 -->
        <p><b>Category :</b> ${product.category}</p>

        <!-- Task 6 -->
        <p>⭐ ${product.rating.rate}</p>

        <!-- Task 15 -->
        <p>
        ${
        product.description.length>100
        ?
        product.description.substring(0,100)+" Read More..."
        :
        product.description
        }
        </p>

        <!-- Uncomment for price -->
        <!--
        <p>$${product.price}</p>
        -->

        </div>

        `;
    });

}

//===========================
// Task 3
//===========================

// display(products.filter(p=>p.price<100));


//===========================
// Task 4
//===========================

// display(products.filter(p=>p.price>100));


//===========================
// Task 7 Search
//===========================

search.addEventListener("keyup",()=>{

let text=search.value.toLowerCase();

let filtered=products.filter(product=>{

return product.title.toLowerCase().includes(text);

});

display(filtered);

});


//===========================
// Task 8 Electronics
//===========================

// display(products.filter(p=>p.category=="electronics"));


//===========================
// Task 9 Men's Clothing
//===========================

// display(products.filter(p=>p.category=="men's clothing"));


//===========================
// Task 10 Women's Clothing
//===========================

// display(products.filter(p=>p.category=="women's clothing"));


//===========================
// Task 11 Jewellery
//===========================

// display(products.filter(p=>p.category=="jewelery"));


//===========================
// Task 12 First 5
//===========================

// display(products.slice(0,5));


//===========================
// Task 13 Last 5
//===========================

// display(products.slice(-5));


//===========================
// Task 16 Highest Rated
//===========================

// let highest=products.reduce((a,b)=>
// a.rating.rate>b.rating.rate?a:b
// );

// display([highest]);


//===========================
// Task 17 Cheapest
//===========================

// let cheapest=products.reduce((a,b)=>
// a.price<b.price?a:b
// );

// display([cheapest]);


//===========================
// Task 18 Costliest
//===========================

// let costliest=products.reduce((a,b)=>
// a.price>b.price?a:b
// );

// display([costliest]);