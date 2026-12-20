document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    var year = document.getElementById("current-year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    var currentPage = window.location.pathname.split("/").pop();
    var links = document.querySelectorAll(".main-nav a");

    links.forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});
