PORTO'S DONUTS - STUDENT WEBSITE PROJECT

WHAT IS INCLUDED
- Separate pages for Home, Menu, Product Details, About, Custom Orders, Contact and Cart.
- HTML, CSS and JavaScript only.
- Product catalogue loaded from data/products.json using Fetch and async/await.
- Search, category filtering and price/name sorting.
- Product details, add-to-cart, quantity changes and remove buttons.
- Cart saved in LocalStorage.
- Custom order and contact forms with browser-side validation and demo confirmation.
- Responsive layout using CSS Grid, Flexbox and media queries.

HOW TO RUN ON LOCALHOST
1. Open the Portos-Bakery folder in Visual Studio Code.
2. Open index.html.
3. Run the folder using the Live Server extension.
4. Keep the folder running through Live Server while using the website. The product JSON file is loaded with Fetch, so do not open the HTML files directly using file://.

PRODUCTS AND PRICES
Edit data/products.json to add products or change prices. Each product has an id, name, category, description, price, priceStatus, image, available and featured field.

Price status values:
- online: price shown in an online product listing, but still needs direct confirmation with Porto's.
- sample: sample value used to make the student cart and totals work. It is not a confirmed Porto's price.

The online listing showed a 2.5 lb chocolate cake at PKR 3,200 and a pineapple/black forest cake at PKR 3,000. The listing is older and the prices must be confirmed directly before public use. All other product prices are sample values for this coursework prototype.

PRODUCT SOURCES
Product names are based on online menu listings and customer references for Porto's Donuts Quetta. The donut display images are from the Porto's listing on True Quetta. The chocolate cake photographs and the two cake prices are from GiftMix Services' Porto's product listing. These third-party images are used as initial references for this student prototype. Obtain permission or replace them with images supplied by Porto's before publishing a business website.

BUSINESS DETAILS TO VERIFY
Online directories show a Zarghun Road listing near Ufone Head Office with phone +92 316 8192611 and daily hours shown as 9 AM to 11 PM. Another listing shows Shop #2, Shahbaz Town near Agha Pharmacy, with phone (081) 2823994. The business details vary between directories, so confirm the correct branches, phone numbers and hours with Porto's before public use.

PROJECT LIMITS
This is a front-end coursework prototype. The cart and form confirmations are stored or shown in the browser only. There is no real order submission, admin login, database, online payment or backend server. Product images are currently loaded from third-party image URLs, so an internet connection is needed for those pictures.
