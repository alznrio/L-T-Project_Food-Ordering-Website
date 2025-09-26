$(document).ready(function() {
    const restaurants = [
        { name: "Pizza Place", cuisine: "Italian, Fast Food", img: "images/pizza.jpg", menu: [
            {name:"Margherita Pizza", price: 10},
            {name:"Pepperoni Pizza", price: 12},
        ]},
        { name: "Burger Joint", cuisine: "American, Fast Food", img: "images/burger.webp", menu: [
            {name:"Cheeseburger", price: 8},
            {name:"Veggie Burger", price: 7},
        ]},
        { name: "Sushi House", cuisine: "Japanese, Seafood", img: "images/sushi.jpeg", menu: [
            {name:"Salmon Roll", price: 15},
            {name:"Tuna Roll", price: 16},
        ]}
    ];

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function updateCartCount() {
        $('#cart-count').text(cart.length);
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }

    function renderRestaurants() {
        const container = $('#restaurant-list');
        container.empty();
        restaurants.forEach((rest, index) => {
            const card = `
            <div class="col-md-4 mb-3">
                <div class="card">
                    <img src="${rest.img}" class="card-img-top" alt="${rest.name}">
                    <div class="card-body">
                        <h5 class="card-title">${rest.name}</h5>
                        <p class="card-text">${rest.cuisine}</p>
                        <button class="btn btn-primary view-menu" data-index="${index}">View Menu</button>
                    </div>
                </div>
            </div>`;
            container.append(card);
        });
    }

    function renderMenu(index) {
        const rest = restaurants[index];
        const menuWindow = window.open("", "_blank", "width=600,height=600");
        let html = `
        <html>
        <head>
            <title>${rest.name} Menu</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="p-3">
            <h2>${rest.name}</h2>
            <div class="container"><div class="row">`;
        rest.menu.forEach(item => {
            html += `
            <div class="col-md-6 mb-3">
                <div class="card p-2">
                    <h5>${item.name}</h5>
                    <p>Price: $${item.price.toFixed(2)}</p>
                    <button onclick="window.opener.addToCart('${item.name}', ${item.price}); alert('${item.name} added to cart!');" class="btn btn-success">Add to Cart</button>
                </div>
            </div>`;
        });
        html += `</div></div></body></html>`;
        menuWindow.document.write(html);
        menuWindow.document.close();
    }

    // Expose addToCart globally for popup window
    window.addToCart = function(name, price) {
        cart.push({name, price, qty:1});
        saveCart();
    }

    $(document).on('click', '.view-menu', function() {
        const index = $(this).data('index');
        renderMenu(index);
    });

    renderRestaurants();
    updateCartCount();
});
