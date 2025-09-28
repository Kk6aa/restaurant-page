import "./styles.css";

import {loadHome} from "../components/home";
import {loadAbout} from "../components/about"
import {loadMenu} from "../components/menu"


const home = document.querySelector(".home")
const menu = document.querySelector(".menu")
const about = document.querySelector(".about")
const nav = document.querySelector(".navs")


function clearContent() {
    const content = document.querySelector("#content")
    content.textContent = '';
}

document.addEventListener("DOMContentLoaded", () => loadHome())


home.addEventListener("click", () => {
    clearContent()
    loadHome();
})

menu.addEventListener("click", () => {
    clearContent()
    loadMenu();
})

about.addEventListener("click", () => {
    clearContent()
    loadAbout();
})