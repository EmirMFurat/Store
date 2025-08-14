const productList = document.getElementById('product-list');
const cartAmount = document.getElementById('cartAmount');
const totalP = document.getElementById('total')
const card = document.getElementById('card');


window.onload = function () {
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(data => {
            const products = data.products

            products.forEach(product => {
                console.log(product, 'product')
                const div = document.createElement('div')
                div.className = 'product';
                div.innerHTML = `
                  <img class="image" src="${product.thumbnail}" width="150" alt="${product.title}">
                  <h3 class="h3">${product.title}</h3>
                  <p class="description">&nbsp ${product.description}</p>
                  <p class="price"> $ ${product.price} </p>
                  <button onclick="addToCart(${product.id}, '${product.title}', ${product.price}, '${product.thumbnail}')"class="button"> Add to Cart</button>
                  
                `;
                card.appendChild(div);
            })


        })
    updateCartCount();
}

function addToCart(id, title, price, image) {
    fetch('https://dummyjson.com/carts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId: 1,
            products: [
                { id: id, quantity: 1 }
            ]
        })
    })
        .then(res => res.json())
        .then(data1 => {
            console.log("Added to Cart", data1);
            alert("Product has been added to cart.")
            const bag = data1.products
            bag.forEach(product => {
                console.log(product, 'cart')
            })
        })
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ id, title, price, image, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

}
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(product => product.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalQuantity = 0;

    cart.forEach(product => {
        totalQuantity += product.quantity;

    });
    document.getElementById('cartAmount').textContent = totalQuantity;
}
