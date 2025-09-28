const content = document.querySelector("#content");

export function loadAbout() {

    const aboutTitle = document.createElement("h1")
    aboutTitle.classList.add("aboutTitle")
    content.appendChild(aboutTitle)
    aboutTitle.textContent = "About The Restaurant"
    aboutTitle.style.textAlign = "center"

    const aboutContentDesc = document.createElement("div")
    aboutContentDesc.classList.add("aboutContentDesc")
    content.appendChild(aboutContentDesc)

    const aboutDesc = document.createElement("p")
    aboutDesc.classList.add("aboutDesc")
    aboutContentDesc.appendChild(aboutDesc)
    aboutDesc.textContent = "At Ahmed's Heaven, our mission is simple: to create unforgettable dining experiences for every guest. Founded with a passion for global cuisines and a love for fresh, high-quality ingredients, we bring together flavors from around the world under one roof. Our chefs craft each dish with care, and our team is dedicated to making every visit warm, welcoming, and memorable. Whether you’re celebrating a special occasion or just grabbing a bite, Flavor Haven is your destination for delicious food and exceptional service."
    
}