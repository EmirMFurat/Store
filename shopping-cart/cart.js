document.addEventListener("DOMContentLoaded", () => {
    const cartContainer = document.getElementById('cart');

    let cart=JSON.parse(localStorage.getItem('cart')) || [];


            cart.forEach(product => {
                const card = document.createElement('div');                
                card.className='product';
                card.innerHTML = `
                    <img src="${product.image}" alt="${product.title}">
                    <h3 class="h3">${product.title}</h3>
                    <p class="price">$ ${product.price} </p>
                    <p class="quantity">Quantity:  ${product.quantity}</p>
                    <p class="total"> Total Price: ${product.price*product.quantity} $</p>
                    <button onclick="removeFromCart(${product.id},this)"class="button"><i class="bi bi-trash3-fill"></i></button>
                `;
                
                cartContainer.appendChild(card);
            });
        });

        function removeFromCart(id,btn) {
            let cart=JSON.parse(localStorage.getItem('cart'));
            cart=cart.filter(product=> product.id!==id);
            localStorage.setItem('cart', JSON.stringify(cart));
           
            const productCard=btn.closest('.product');
            if(productCard){
                productCard.remove();
            }
            
        }

