alert("Welcome to the best pizzeria");

let itemCount = 0;
let totalPrice = 0;

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartItemCount = document.getElementById("cart-item-count");
const cartTotal = document.getElementById("cart-total");

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.parentElement;

        const pizzaName =
            card.querySelector(".pizza-name").textContent.trim();

        const pizzaPrice =
            parseInt(
                card.querySelector(".pizza-price").textContent.trim()
            );

        

        const li = document.createElement("li");

        li.textContent = `${pizzaName} - $${pizzaPrice}`;

        cartItems.appendChild(li);

        

        itemCount++;
        totalPrice += pizzaPrice;

        cartCount.textContent = itemCount;
        cartItemCount.textContent = itemCount;
        cartTotal.textContent = totalPrice;

        

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add To Cart";
        }, 1000);

    });

});



const heroPizza = document.getElementById("heroPizza");

window.addEventListener("scroll", () => {

    const rotationValue = window.scrollY * 0.25;

    heroPizza.style.transform =
        `rotate(${rotationValue}deg)`;

});



const checkoutBtn =
    document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", () => {

    if(itemCount === 0){

        alert("🛒 Your cart is empty!");

        return;
    }

    alert(
        `🍕 Order placed!\n\nItems: ${itemCount}\nTotal: $${totalPrice}`
    );

});