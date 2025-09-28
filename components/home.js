const content = document.querySelector("#content");

export function loadHome() {

    const title = document.createElement("h1")
    title.classList.add("title")
    title.textContent = "Ahmed's newly Opened Restaurant ✨"
    content.appendChild(title);
    title.style.textAlign = "center"

    const contentContainer = document.createElement("div")
    contentContainer.classList.add("contentContainer")
    content.appendChild(contentContainer)

    const desc = document.createElement("h4")
    desc.classList.add("homedesc")
    contentContainer.appendChild(desc)
    desc.textContent = "At Ahmed's Heaven, we bring the world to your plate! From sizzling gourmet dishes to comforting classics, our chefs craft every meal with passion and the freshest ingredients. Whether you're here for a quick bite or a leisurely dining experience, we promise a taste adventure that will delight your senses and leave you coming back for more. Come in, relax, and let your taste buds explore!";

}