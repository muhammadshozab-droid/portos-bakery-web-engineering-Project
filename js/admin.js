const adminPassword = "porto123";
let adminProducts = [];
let editingProductId = null;

async function loadAdminProducts() {
    const savedProducts = localStorage.getItem("portosProducts");

    if (savedProducts !== null) {
        try {
            adminProducts = JSON.parse(savedProducts);
        } catch (error) {
            adminProducts = [];
        }
    } else {
        try {
            const response = await fetch("data/products.json");
            if (!response.ok) throw new Error("Products could not be loaded");
            adminProducts = await response.json();
        } catch (error) {
            document.getElementById("product-message").textContent = "Could not load the product list. Run the site with Live Server.";
        }
    }

    displayAdminProducts();
}

function saveAdminProducts() {
    localStorage.setItem("portosProducts", JSON.stringify(adminProducts));
    displayAdminProducts();
}

function escapeText(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return replacements[character];
    });
}

function displayAdminProducts() {
    const area = document.getElementById("admin-products-list");
    const count = document.getElementById("product-count");

    count.textContent = `${adminProducts.length} products`;

    if (!adminProducts.length) {
        area.innerHTML = '<tr><td colspan="5">No products found.</td></tr>';
        return;
    }

    area.innerHTML = adminProducts.map(product => `
        <tr>
            <td>${escapeText(product.name)}</td>
            <td>${escapeText(product.category)}</td>
            <td>PKR ${Number(product.price).toLocaleString()}</td>
            <td>${product.available ? "Available" : "Unavailable"}</td>
            <td>
                <button type="button" class="admin-action-button" onclick="editProduct(${Number(product.id)})">Edit</button>
                <button type="button" class="admin-delete-button" onclick="deleteProduct(${Number(product.id)})">Delete</button>
            </td>
        </tr>
    `).join("");
}

function clearProductForm() {
    document.getElementById("product-form").reset();
    document.getElementById("product-available").checked = true;
    document.getElementById("form-title").textContent = "Add Product";
    document.getElementById("save-product-button").textContent = "Add Product";
    document.getElementById("cancel-edit-button").hidden = true;
    editingProductId = null;
}

function editProduct(id) {
    const product = adminProducts.find(item => Number(item.id) === Number(id));
    if (!product) return;

    editingProductId = Number(product.id);
    document.getElementById("product-name").value = product.name;
    document.getElementById("product-category").value = product.category;
    document.getElementById("product-price").value = product.price;
    document.getElementById("product-description").value = product.description;
    document.getElementById("product-image").value = product.image;
    document.getElementById("product-available").checked = product.available;
    document.getElementById("form-title").textContent = "Edit Product";
    document.getElementById("save-product-button").textContent = "Save Changes";
    document.getElementById("cancel-edit-button").hidden = false;
    document.getElementById("product-message").textContent = "You are editing this product.";
    document.getElementById("product-form").scrollIntoView({ behavior: "smooth" });
}

function deleteProduct(id) {
    const product = adminProducts.find(item => Number(item.id) === Number(id));
    if (!product) return;
    if (!confirm(`Delete ${product.name} from the menu?`)) return;

    adminProducts = adminProducts.filter(item => Number(item.id) !== Number(id));
    saveAdminProducts();
    document.getElementById("product-message").textContent = "Product deleted from this browser's menu.";

    if (editingProductId === Number(id)) clearProductForm();
}

document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const enteredPassword = document.getElementById("admin-password").value;

    if (enteredPassword === adminPassword) {
        document.getElementById("admin-login").hidden = true;
        document.getElementById("admin-content").hidden = false;
        loadAdminProducts();
    } else {
        document.getElementById("login-message").textContent = "Incorrect password. Please try again.";
    }
});

document.getElementById("product-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("product-name").value.trim();
    const category = document.getElementById("product-category").value;
    const price = Number(document.getElementById("product-price").value);
    const description = document.getElementById("product-description").value.trim();
    const image = document.getElementById("product-image").value.trim();
    const available = document.getElementById("product-available").checked;

    if (!name || !category || price <= 0 || !description || !image) {
        document.getElementById("product-message").textContent = "Please complete all fields with valid information.";
        return;
    }

    if (editingProductId !== null) {
        adminProducts = adminProducts.map(product => {
            if (Number(product.id) === editingProductId) {
                return { ...product, name, category, price, description, image, available };
            }
            return product;
        });
        document.getElementById("product-message").textContent = "Product information updated.";
    } else {
        const newId = adminProducts.length ? Math.max(...adminProducts.map(product => Number(product.id))) + 1 : 1;
        adminProducts.push({ id: newId, name, category, price, description, image, available });
        document.getElementById("product-message").textContent = "New product added to the menu.";
    }

    saveAdminProducts();
    clearProductForm();
});

document.getElementById("cancel-edit-button").addEventListener("click", clearProductForm);

document.getElementById("reset-products-button").addEventListener("click", async function () {
    if (!confirm("Restore the original products from products.json? Your admin changes will be removed from this browser.")) return;

    localStorage.removeItem("portosProducts");
    adminProducts = [];
    await loadAdminProducts();
    document.getElementById("product-message").textContent = "Original product list restored.";
    clearProductForm();
});

document.getElementById("logout-button").addEventListener("click", function () {
    document.getElementById("admin-content").hidden = true;
    document.getElementById("admin-login").hidden = false;
    document.getElementById("admin-password").value = "";
    document.getElementById("login-message").textContent = "";
    clearProductForm();
});
