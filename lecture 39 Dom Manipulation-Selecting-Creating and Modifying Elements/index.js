
// let h1 = document.getElementById("h1")
// let h1 = document.querySelector("h2")
// let h1 = document.querySelector(".h1")
// let h1 = document.querySelector("#h1")


// let h1 = document.querySelectorAll("#h1")
// console.log(h1);

// let p = document.querySelector("#desc")

// p.textContent = "<h2> hello dosto kese ho </h2>"
// p.innerHTML = "<h2> Hello dostoooo </h2>"  // very very risky

// console.log(p);

// console.log(p.textContent);
// console.log(p.innerHTML);
// console.log(p.innerText);


// p.setAttribute("style", "color: red; font-size: 50px; background-color: pink; ")

// let btn = document.querySelector("#btn")

// btn.setAttribute("disabled", "true")
// btn.removeAttribute("disabled")
// btn.textContent = "remove"

// let res = p.getAttribute("style")
// console.log(res);

// p.removeAttribute("style")


// p.classList.add("random")
// p.classList.remove("random")
// p.classList.toggle("random")
// p.classList.contains("random")

// console.log(p.classList.contains("random"));

// p.style.backgroundColor = "red" // camel case

// p.dataset.helloDostoHii = "hii"
// console.log(p.dataset.helloDostoHii);


// let div = document . createElement("div")
// let div2 = document.createElement("div")

// div.textContent = "hello"
// div2.textContent = "hello subhash"

let body = document.querySelector("body")

// body.appendChild(div)
// body.appendChild(div2)

// body.append(div, div2) //  insert in last of body
// body.prepend(div, div2) //  insert in start of body


let products = [
    {
        name: "Iphone 20",
        price: 123449,
        imgUrl : "https://m.media-amazon.com/images/I/71lm2VKd5pL._SL1500_.jpg"
    },
    {
        name: "Samsung glaxy 20",
        price: 90000,
        imgUrl : "https://m.media-amazon.com/images/I/71lm2VKd5pL._SL1500_.jpg"
    },
    {
        name: "OnePlus 20",
        price: 50000,
        imgUrl : "https://m.media-amazon.com/images/I/614tE-mOJeL._SX679_.jpg"
    },
    {
        name: "redmi 20",
        price: 20000,
        imgUrl : "https://m.media-amazon.com/images/I/71lm2VKd5pL._SL1500_.jpg"
    },
    {
        name: "Oppo 19",
        price: 53499,
        imgUrl : "https://m.media-amazon.com/images/I/71lm2VKd5pL._SL1500_.jpg"
    },
]



let productList = document.querySelector("#product-list")


products.forEach((product) => {
    const card = document.createElement("div")
    card.classList.add("Product");




    // const upperDiv = document.createElement("div")
    // const lowerDiv = document.createElement("div")

    // const img = document.createElement("img")

    // img.setAttribute("src" , "https://m.media-amazon.com/images/I/71lm2VKd5pL._SL1500_.jpg" )

    // upperDiv.append(img)

    // card.append(upperDiv)

    // productList.append(card)


    
    card.innerHTML = `<div>
        <img src=${product.imgUrl} alt="">
     </div>
    <div class="ProductDetail">
        <p>${product.name}</p>
        <p>${product.price}</p>
     </div>`

     productList.append(card)

})


let h2 = document.querySelector("#h23")

// body.removeChild(h2) // you have to perform on parent

h2.remove() // directly on the element you want to remove



let clone = productList.cloneNode(true);

// console.log(clone);
body.append(clone)

const items = productList.children

productList.insertBefore(h2 , items[2]) // for precise positioning

// items[2].before(h2)
items[2].after(h2)