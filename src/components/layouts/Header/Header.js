import "./_header.scss";
import { navLinks, userLinks } from "../../../Data/links.js";
import { NavLink } from "./Navigation/NavLink/NavLink.js";
import { UserLink } from "./Navigation/UserLink/UserLink.js";
import { Input } from "../../elements/Input/Input.js";

export const Header = (onSearch) => {
    const header = document.createElement("header");
    header.classList.add("header");

    const logo = document.createElement("img");
    logo.src = "https://res.cloudinary.com/dfnyu2etk/image/upload/q_auto/f_auto/v1775814340/Pinterest-logo_hmvbio.png";
    logo.alt = "Pinterest Logo";
    logo.classList.add("logo");

    logo.addEventListener("click", () => {
        onSearch("Rock The Code");
    });

    const nav = document.createElement("nav");
    const ul = document.createElement("ul");
    ul.classList.add("nav-list");

    navLinks.forEach((link) => {
        ul.append(NavLink(link));
    });

    nav.append(ul);

    const searchInput = Input({
        id: "searchInput",
        name: "search",
        placeholder: "🔎 Buscar",
        className: "search-bar"
    });

    searchInput.addEventListener("keypress", (evento) => {
        if (evento.key === "Enter") {
            const valorBusqueda = searchInput.value.trim();
            if (valorBusqueda !== "") {
                onSearch(valorBusqueda);
                searchInput.value = ""; 
            }
        }
    });

    const userNav = document.createElement("nav");
    userNav.classList.add("user-nav");
    const userUl = document.createElement("ul");
    userUl.classList.add("user-menu");

    userLinks.forEach((link) => {
        userUl.append(UserLink(link));
    });

    userNav.append(userUl);
    header.append(logo, nav, searchInput, userNav);

    const app = document.querySelector("#app");
    app.append(header);
};