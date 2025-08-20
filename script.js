// script.js
function addToCart(title, price, image) {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        alert('Please log in to add books to your cart.');
        return;
    }
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ title, price, image });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${title} added to cart!`);
}

function loadCart() {
    const cartList = document.getElementById('cart-items');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<li>No items in cart.</li>';
        document.getElementById('total-amount').innerText = '';
    } else {
        cartList.innerHTML = '';
        cart.forEach(item => {
            total += Number(item.price);
            const li = document.createElement('li');
            li.innerHTML = `
                <img src="${item.image}" alt="${item.title}" width="60" style="vertical-align: middle; margin-right: 10px;">
                <strong>${item.title}</strong> - Rs ${item.price}
            `;
            cartList.appendChild(li);
        });
        document.getElementById('total-amount').innerText = `Total Bill Amount: Rs ${total}`;
    }
}

function clearCart() {
    localStorage.removeItem('cart');
    loadCart();
    alert('Cart cleared!');
}