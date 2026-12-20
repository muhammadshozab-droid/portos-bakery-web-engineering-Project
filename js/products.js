let allProducts = [];

async function loadProducts() {
    try {
        const savedProducts = localStorage.getItem("portosProducts");

        if (savedProducts !== null) {
            allProducts = JSON.parse(savedProducts);

            if (!Array.isArray(allProducts)) {
                throw new Error("Invalid saved product list.");
            }
        } else {
            const response = await fetch("data/products.json");

            if (!response.ok) {
                throw new Error("Products could not be loaded.");
            }

            allProducts = await response.json();
        }

        window.productList = allProducts;

        displayFeaturedProducts();
        displayMenuProducts();
        displayProductDetails();

    } catch (error) {
        console.error("Product loading error:", error);

        const menu = document.getElementById("product-grid");
        const featured = document.getElementById("featured-products");
        const details = document.getElementById("product-detail");

        if (menu) {
            menu.innerHTML = "<p>Products could not be loaded.</p>";
        }

        if (featured) {
            featured.innerHTML = "<p>Featured products could not be loaded.</p>";
        }

        if (details) {
            details.innerHTML = "<p>Product details could not be loaded.</p>";
        }
    }
}

function productCard(product) {
    return `
        <article class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">PKR ${Number(product.price).toLocaleString("en-PK")}</p>
            <p>${product.available ? "Available" : "Unavailable"}</p>

            <a class="text-link" href="product.html?id=${product.id}">
                View details
            </a>

            <br>

            <button
                class="button"
                onclick="addProductToCart('${product.id}')"
                ${product.available ? "" : "disabled"}>
                Add to Cart
            </button>
        </article>
    `;
}

function displayFeaturedProducts() {
    const area = document.getElementById("featured-products");

    if (!area) {
        return;
    }

    const featured = allProducts
        .filter(product => product.available)
        .slice(0, 3);

    area.innerHTML = featured.map(productCard).join("");
}

function displayMenuProducts() {
    const area = document.getElementById("product-grid");

    if (!area) {
        return;
    }

    const search = document.getElementById("product-search");
    const sort = document.getElementById("sort-products");
    const count = document.getElementById("product-result-count");

    const filterButtons = document.querySelectorAll(
        "#category-filters .filter-button"
    );

    let selectedCategory = "All";

    function updateProducts() {
        let list = allProducts.filter(product => product.available);

        if (search) {
            const term = search.value.toLowerCase();

            if (term) {
                list = list.filter(product =>
                    product.name.toLowerCase().includes(term) ||
                    product.description.toLowerCase().includes(term)
                );
            }
        }

        if (selectedCategory !== "All") {
            list = list.filter(product =>
                product.category === selectedCategory
            );
        }

        if (sort) {
            if (sort.value === "low") {
                list.sort((a, b) => a.price - b.price);
            }

            if (sort.value === "high") {
                list.sort((a, b) => b.price - a.price);
            }

            if (sort.value === "name") {
                list.sort((a, b) => a.name.localeCompare(b.name));
            }
        }

        if (list.length > 0) {
            area.innerHTML = list.map(productCard).join("");
        } else {
            area.innerHTML = "<p>No products found.</p>";
        }

        if (count) {
            count.textContent = list.length + " products";
        }
    }

    if (search) {
        search.addEventListener("input", updateProducts);
    }

    if (sort) {
        sort.addEventListener("change", updateProducts);
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            selectedCategory = this.dataset.category;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            updateProducts();
        });
    });

    updateProducts();
}

function addProductToCart(id) {
    const product = allProducts.find(item =>
        String(item.id) === String(id)
    );

    if (!product) {
        alert("Product not found.");
        return;
    }

    if (!product.available) {
        alert("This product is currently unavailable.");
        return;
    }

    if (typeof addToCart === "function") {
        addToCart(product, 1);
    } else {
        alert("Cart system could not be loaded. Please refresh the page.");
    }
}

function displayProductDetails() {
    const area = document.getElementById("product-detail");

    if (!area) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const product = allProducts.find(item =>
        String(item.id) === String(id)
    );

    if (!product) {
        area.innerHTML = "<p>Product not found.</p>";
        return;
    }

    area.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div>
            <p class="eyebrow">${product.category}</p>

            <h1>${product.name}</h1>

            <p>${product.description}</p>

            <h2>PKR ${Number(product.price).toLocaleString("en-PK")}</h2>

            <p>${product.available ? "Available" : "Unavailable"}</p>

            <button
                class="button"
                onclick="addProductToCart('${product.id}')"
                ${product.available ? "" : "disabled"}>
                Add to Cart
            </button>

            <p>
                <a href="menu.html">Back to Menu</a>
            </p>
        </div>
    `;
}

loadProducts();