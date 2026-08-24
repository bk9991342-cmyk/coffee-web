/* =========================================
   SELECT ELEMENTS
========================================= */

const header = document.querySelector("#header");

const menuIcon = document.querySelector("#menu-icon");

const navbar = document.querySelector(".navbar");

const searchBox = document.querySelector(".search-box");

const searchIcon = document.querySelector("#search-icon");

const closeSearch = document.querySelector("#close-search");

const searchInput = document.querySelector("#search");

const overlay = document.querySelector(".overlay");


/* =========================================
   PRODUCTS
========================================= */

const productCards =
    document.querySelectorAll(".product-card");

const addCartButtons =
    document.querySelectorAll(".add-cart");

const wishlistButtons =
    document.querySelectorAll(".wishlist-btn");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const noProducts =
    document.querySelector(".no-products");

let selectedCategory = "all";


/* =========================================
   CART ELEMENTS
========================================= */

const cart =
    document.querySelector(".cart");

const cartIcon =
    document.querySelector("#cart-icon");

const closeCart =
    document.querySelector("#close-cart");

const cartContent =
    document.querySelector(".cart-content");

const cartCount =
    document.querySelector(".cart-count");

const totalPrice =
    document.querySelector(".total-price");

const checkoutButton =
    document.querySelector(".checkout-btn");


/* =========================================
   WISHLIST ELEMENTS
========================================= */

const wishlist =
    document.querySelector(".wishlist");

const wishlistIcon =
    document.querySelector("#wishlist-icon");

const closeWishlist =
    document.querySelector("#close-wishlist");

const wishlistContent =
    document.querySelector(".wishlist-content");

const wishlistCount =
    document.querySelector(".wishlist-count");


/* =========================================
   LOCAL STORAGE
========================================= */

let cartItems =
    JSON.parse(localStorage.getItem("coffeeCart")) || [];

let wishlistItems =
    JSON.parse(localStorage.getItem("coffeeWishlist")) || [];


/* =========================================
   MOBILE MENU
========================================= */

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

    searchBox.classList.remove("active");

});


/* =========================================
   SEARCH OPEN
========================================= */

searchIcon.addEventListener("click", () => {

    searchBox.classList.toggle("active");

    navbar.classList.remove("active");

    if (searchBox.classList.contains("active")) {

        searchInput.focus();

    }

});


/* =========================================
   CLOSE SEARCH
========================================= */

closeSearch.addEventListener("click", () => {

    searchBox.classList.remove("active");

});


/* =========================================
   SCROLL HEADER
========================================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 0) {

        header.classList.add("shadow");

    } else {

        header.classList.remove("shadow");

    }

    navbar.classList.remove("active");

});


/* =========================================
   CLOSE MENUS WHEN LINK CLICKED
========================================= */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/* =========================================
   OPEN CART
========================================= */

cartIcon.addEventListener("click", () => {

    closeSidebars();

    cart.classList.add("active");

    overlay.classList.add("active");

});


/* =========================================
   CLOSE CART
========================================= */

closeCart.addEventListener("click", () => {

    cart.classList.remove("active");

    overlay.classList.remove("active");

});


/* =========================================
   OPEN WISHLIST
========================================= */

wishlistIcon.addEventListener("click", () => {

    closeSidebars();

    wishlist.classList.add("active");

    overlay.classList.add("active");

});


/* =========================================
   CLOSE WISHLIST
========================================= */

closeWishlist.addEventListener("click", () => {

    wishlist.classList.remove("active");

    overlay.classList.remove("active");

});


/* =========================================
   OVERLAY
========================================= */

overlay.addEventListener("click", () => {

    closeSidebars();

});


function closeSidebars() {

    cart.classList.remove("active");

    wishlist.classList.remove("active");

    overlay.classList.remove("active");

}


/* =========================================
   GET PRODUCT DATA
========================================= */

function getProductData(productCard) {

    return {

        id: productCard.dataset.id,

        name:
            productCard
                .querySelector("h3")
                .textContent
                .trim(),

        price:
            parseFloat(
                productCard
                    .querySelector(".price")
                    .textContent
                    .replace("$", "")
            ),

        image:
            productCard
                .querySelector("img")
                .src

    };

}


/* =========================================
   ADD TO CART
========================================= */

addCartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productCard =
            button.closest(".product-card");

        const product =
            getProductData(productCard);


        const existingProduct =
            cartItems.find(
                item => item.id === product.id
            );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cartItems.push({

                ...product,

                quantity: 1

            });

        }


        saveCart();

        updateCart();

        openCart();

    });

});


/* =========================================
   OPEN CART FUNCTION
========================================= */

function openCart() {

    closeSidebars();

    cart.classList.add("active");

    overlay.classList.add("active");

}


/* =========================================
   SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "coffeeCart",
        JSON.stringify(cartItems)
    );

}


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    cartContent.innerHTML = "";

    let total = 0;

    let count = 0;


    /* Empty cart */

    if (cartItems.length === 0) {

        cartContent.innerHTML = `

            <p class="empty-cart">
                Your cart is empty.
            </p>

        `;

        cartCount.textContent = "0";

        totalPrice.textContent = "$0.00";

        return;

    }


    /* Create cart items */

    cartItems.forEach((item, index) => {

        total += item.price * item.quantity;

        count += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h3>
                    ${item.name}
                </h3>

                <div class="price">
                    $${item.price.toFixed(2)}
                </div>

                <div class="quantity">

                    <button
                        class="decrease"
                        data-index="${index}">
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        class="increase"
                        data-index="${index}">
                        +
                    </button>

                </div>

                <button
                    class="remove-item"
                    data-index="${index}">
                    Remove
                </button>

            </div>

        `;


        cartContent.appendChild(cartItem);

    });


    /* Update total */

    totalPrice.textContent =
        `$${total.toFixed(2)}`;


    /* Update counter */

    cartCount.textContent = count;


    /* Add buttons */

    addCartButtonEvents();

}


/* =========================================
   CART BUTTON EVENTS
========================================= */

function addCartButtonEvents() {


    /* Increase */

    document
        .querySelectorAll(".increase")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);

                cartItems[index].quantity++;

                saveCart();

                updateCart();

            });

        });


    /* Decrease */

    document
        .querySelectorAll(".decrease")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);


                if (
                    cartItems[index].quantity > 1
                ) {

                    cartItems[index].quantity--;

                } else {

                    cartItems.splice(index, 1);

                }


                saveCart();

                updateCart();

            });

        });


    /* Remove */

    document
        .querySelectorAll(".remove-item")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);

                cartItems.splice(index, 1);

                saveCart();

                updateCart();

            });

        });

}


/* =========================================
   WISHLIST
========================================= */

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productCard =
            button.closest(".product-card");

        const product =
            getProductData(productCard);


        const existingProduct =
            wishlistItems.find(
                item => item.id === product.id
            );


        if (existingProduct) {

            wishlistItems =
                wishlistItems.filter(
                    item => item.id !== product.id
                );

        } else {

            wishlistItems.push(product);

        }


        saveWishlist();

        updateWishlist();

    });

});


/* =========================================
   SAVE WISHLIST
========================================= */

function saveWishlist() {

    localStorage.setItem(
        "coffeeWishlist",
        JSON.stringify(wishlistItems)
    );

}


/* =========================================
   UPDATE WISHLIST
========================================= */

function updateWishlist() {

    wishlistContent.innerHTML = "";


    /* Update counter */

    wishlistCount.textContent =
        wishlistItems.length;


    /* Empty wishlist */

    if (wishlistItems.length === 0) {

        wishlistContent.innerHTML = `

            <p class="empty-wishlist">
                Your wishlist is empty.
            </p>

        `;

    } else {


        /* Create wishlist items */

        wishlistItems.forEach(item => {

            const wishlistItem =
                document.createElement("div");

            wishlistItem.className =
                "wishlist-item";


            wishlistItem.innerHTML = `

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="wishlist-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <span>
                        $${item.price.toFixed(2)}
                    </span>

                    <br>

                    <button
                        class="wishlist-cart-btn"
                        data-id="${item.id}">
                        Add to Cart
                    </button>

                </div>

            `;


            wishlistContent.appendChild(
                wishlistItem
            );

        });

    }


    /* Update heart buttons */

    wishlistButtons.forEach(button => {

        const productCard =
            button.closest(".product-card");

        const productId =
            productCard.dataset.id;


        const isWishlisted =
            wishlistItems.some(
                item => item.id === productId
            );


        button.classList.toggle(
            "active",
            isWishlisted
        );

    });


    addWishlistCartEvents();

}


/* =========================================
   WISHLIST → CART
========================================= */

function addWishlistCartEvents() {

    document
        .querySelectorAll(".wishlist-cart-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                const productId =
                    button.dataset.id;


                const product =
                    wishlistItems.find(
                        item =>
                            item.id === productId
                    );


                if (!product) return;


                const existingProduct =
                    cartItems.find(
                        item =>
                            item.id === product.id
                    );


                if (existingProduct) {

                    existingProduct.quantity++;

                } else {

                    cartItems.push({

                        ...product,

                        quantity: 1

                    });

                }


                saveCart();

                updateCart();

                openCart();

            });

        });

}


/* =========================================
   SEARCH + CATEGORY FILTER
========================================= */

function filterProducts() {

    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();


    let visibleProducts = 0;


    productCards.forEach(product => {

        const productName =
            product
                .querySelector("h3")
                .textContent
                .toLowerCase();


        const productCategory =
            product.dataset.category;


        const matchesSearch =
            productName.includes(searchValue);


        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;


        if (
            matchesSearch &&
            matchesCategory
        ) {

            product.style.display = "block";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });


    /* Show empty message */

    if (visibleProducts === 0) {

        noProducts.style.display = "block";

    } else {

        noProducts.style.display = "none";

    }

}


/* =========================================
   SEARCH EVENT
========================================= */

searchInput.addEventListener(
    "input",
    filterProducts
);


/* =========================================
   CATEGORY FILTER
========================================= */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {


        /* Remove active */

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        /* Add active */

        button.classList.add("active");


        /* Get category */

        selectedCategory =
            button.dataset.category;


        /* Filter */

        filterProducts();

    });

});


/* =========================================
   CHECKOUT
========================================= */

checkoutButton.addEventListener(
    "click",
    () => {

        if (cartItems.length === 0) {

            alert(
                "Your cart is empty. Add some products first."
            );

            return;

        }


        const total =
            cartItems.reduce(
                (sum, item) =>
                    sum +
                    item.price *
                    item.quantity,
                0
            );


        alert(
            `Thank you for your order!\n\n` +
            `Total: $${total.toFixed(2)}`
        );


        /* Clear cart after checkout */

        cartItems = [];

        saveCart();

        updateCart();

        closeSidebars();

    }
);


/* =========================================
   INITIALIZE APP
========================================= */

updateCart();

updateWishlist();

filterProducts();