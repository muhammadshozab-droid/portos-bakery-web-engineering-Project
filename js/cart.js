function getCart() {
    const savedCart = localStorage.getItem("portosCart");

    if (!savedCart) {
        return [];
    }

    try {
        const cart = JSON.parse(savedCart);
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("portosCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce(function (total, item) {
        return total + Number(item.quantity || 0);
    }, 0);

    document.querySelectorAll(".cart-count, #cart-count").forEach(
        function (element) {
            element.textContent = count;
        }
    );
}

function addToCart(product, quantity) {
    if (!product.available) {
        alert("This product is currently unavailable.");
        return;
    }

    const cart = getCart();
    const amount = Number(quantity) || 1;

    const existingItem = cart.find(function (item) {
        return String(item.id) === String(product.id);
    });

    if (existingItem) {
        existingItem.quantity += amount;
    } else {
        cart.push({
            id: product.id,
            quantity: amount
        });
    }

    saveCart(cart);

    alert(product.name + " added to your cart.");
}

function changeCartQuantity(id, change) {
    let cart = getCart();

    const item = cart.find(function (cartItem) {
        return String(cartItem.id) === String(id);
    });

    if (item) {
        item.quantity += change;
    }

    cart = cart.filter(function (cartItem) {
        return cartItem.quantity > 0;
    });

    saveCart(cart);

    if (window.productList) {
        renderCartPage(window.productList);
    }
}

function removeCartItem(id) {
    let cart = getCart();

    cart = cart.filter(function (item) {
        return String(item.id) !== String(id);
    });

    saveCart(cart);

    if (window.productList) {
        renderCartPage(window.productList);
    }
}

function clearCart() {
    saveCart([]);

    if (window.productList) {
        renderCartPage(window.productList);
    }
}

async function loadCartPage() {
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) {
        return;
    }

    try {
        const savedProducts = localStorage.getItem("portosProducts");
        let products;

        if (savedProducts !== null) {
            products = JSON.parse(savedProducts);
        } else {
            const response = await fetch("data/products.json");

            if (!response.ok) {
                throw new Error("Products could not be loaded.");
            }

            products = await response.json();
        }

        if (!Array.isArray(products)) {
            throw new Error("Invalid product list.");
        }

        window.productList = products;

        renderCartPage(products);

    } catch (error) {
        console.error("Cart loading error:", error);

        cartContainer.innerHTML =
            "<p>Could not load your cart products. Please refresh the page.</p>";
    }
}

function renderCartPage(products) {
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) {
        return;
    }

    const cart = getCart();

    const validItems = cart.map(function (item) {
        const product = products.find(function (entry) {
            return String(entry.id) === String(item.id);
        });

        return {
            item: item,
            product: product
        };
    }).filter(function (entry) {
        return entry.product;
    });

    const totalItems = validItems.reduce(function (total, entry) {
        return total + Number(entry.item.quantity);
    }, 0);

    if (validItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="no-results">
                <h3>Your cart is looking a little empty.</h3>
                <p>Explore the menu and add something sweet.</p>
                <a class="button button-dark" href="menu.html">Explore Menu</a>
            </div>
        `;
    } else {
        cartContainer.innerHTML = validItems.map(function (entry) {
            const item = entry.item;
            const product = entry.product;

            return `
                <div class="cart-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div>
                        <h3>${product.name}</h3>

                        <p>
                            PKR ${Number(product.price).toLocaleString("en-PK")} each
                        </p>

                        <div class="quantity-controls">

                            <button
                                type="button"
                                data-minus="${product.id}">
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button
                                type="button"
                                data-plus="${product.id}">
                                +
                            </button>

                            <button
                                type="button"
                                class="remove-item"
                                data-remove="${product.id}">
                                Remove
                            </button>

                        </div>
                    </div>

                    <div class="cart-item-price">
                        PKR ${(
                            Number(product.price) * Number(item.quantity)
                        ).toLocaleString("en-PK")}
                    </div>

                </div>
            `;
        }).join("");

        cartContainer.querySelectorAll("[data-minus]").forEach(
            function (button) {
                button.addEventListener("click", function () {
                    changeCartQuantity(this.dataset.minus, -1);
                });
            }
        );

        cartContainer.querySelectorAll("[data-plus]").forEach(
            function (button) {
                button.addEventListener("click", function () {
                    changeCartQuantity(this.dataset.plus, 1);
                });
            }
        );

        cartContainer.querySelectorAll("[data-remove]").forEach(
            function (button) {
                button.addEventListener("click", function () {
                    removeCartItem(this.dataset.remove);
                });
            }
        );
    }

    const subtotal = validItems.reduce(function (total, entry) {
        return total +
            Number(entry.product.price) * Number(entry.item.quantity);
    }, 0);

    const itemCount = document.getElementById("cart-total-items");
    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (itemCount) {
        itemCount.textContent = totalItems;
    }

    if (subtotalElement) {
        subtotalElement.textContent =
            "PKR " + subtotal.toLocaleString("en-PK");
    }

    if (totalElement) {
        totalElement.textContent =
            "PKR " + subtotal.toLocaleString("en-PK");
    }

    const clearButton = document.getElementById("clear-cart");

    if (clearButton) {
        clearButton.onclick = function () {
            if (confirm("Do you want to clear your cart?")) {
                clearCart();
            }
        };
    }

    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.onsubmit = function (event) {
            event.preventDefault();

            const message = document.getElementById("checkout-message");

            if (getCart().length === 0) {
                if (message) {
                    message.textContent =
                        "Please add a product to your cart first.";
                }

                return;
            }

            if (message) {
                message.textContent =
                    "Thank you! Your demo order has been completed. No order was sent to Porto's.";
            }

            checkoutForm.reset();

            clearCart();
        };
    }
}

updateCartCount();
loadCartPage();