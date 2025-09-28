import Burger from "../imgs/burger.jpg";
import Dolma from "../imgs/dolma.jpg"
import Zinger from "../imgs/zinger.png"
import Ceasar from "../imgs/cesar.png"


const content = document.querySelector(".content")

const foods = [
    {
        name: "Dolma",
        price: "35$",
        descrption: "Dolma, a beloved Iraqi dish, features grape leaves and vegetables stuffed with spiced rice and meat, slow-cooked in a rich tomato sauce",
        photoPath: Dolma,
    },

    {
        name: "burger",
        price: "25$",
        descrption: "Burger, a beloved global dish, features meat and buns stuffed with cheese ",
        photoPath: Burger,
    },

    {
        name: "Zinger",
        price: "20$",
        descrption: "Zinger is a crispy, golden fried chicken fillet served in a soft bun with fresh toppings and a burst of spicy flavor",
        photoPath: Zinger,
    },

    {
        name: "Ceasar salad",
        price: "23$",
        descrption: "Caesar Salad is a classic mix of crisp romaine lettuce, crunchy croutons, and parmesan, tossed in creamy Caesar dressing.",
        photoPath: Ceasar,
    }
];

class Food {
    
    constructor({name, price, descrption, photoPath}) {
        this.name = name;
        this.price = price;
        this.descrption = descrption;
        this.photoPath = photoPath;
    }

    displayInfo(container) {

        const card = document.createElement("div")
        card.classList.add("card")
        container.appendChild(card)

        const img = document.createElement("img")
        img.classList.add("img")
        img.src = this.photoPath
        img.alt = ""
        card.appendChild(img)

        const foodName = document.createElement("p")
        foodName.classList.add("foodName")
        foodName.textContent = `Cusinise Name: ${this.name}`
        card.appendChild(foodName)

        const foodDesc = document.createElement("div")
        foodDesc.classList.add("foodDesc")
        foodDesc.textContent = `Cuisine description: ${this.descrption}`
        card.appendChild(foodDesc)

        const price = document.createElement("p")
        price.classList.add("price")
        price.textContent = `Price: ${this.price}`
        card.appendChild(price)

        const details = document.createElement("div")
        details.classList.add("details")
        card.appendChild(details)

    }
}

export function loadMenu () {

    const content = document.querySelector("#content")

    const menuTitle = document.createElement("h1")
    menuTitle.classList.add("menuTitle")
    menuTitle.textContent = "Our Menu"
    content.appendChild(menuTitle)

    const cards = document.createElement("div")
    cards.id = "cards"
    content.appendChild(cards)

    foods.forEach(food => {
        let newCard = new Food(food)
        newCard.displayInfo(cards)
    });

}