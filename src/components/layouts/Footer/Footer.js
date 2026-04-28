import "./_footer.scss";
import { footerLinks } from "../../../Data/links.js";

export const Footer = () => {
    const footer = document.createElement("footer");
    footer.className = "footer-container";

    const ul = document.createElement("ul");
    ul.classList.add("footer-links");

    footerLinks.forEach((link) => {
        const li = document.createElement("li");
        const a = document.createElement("a");

        a.href = link.href;
        a.textContent = link.text;

        li.append(a);
        ul.append(li);
    });

    const copyDiv = document.createElement("div");
    copyDiv.classList.add("footer-copy");

    const copyP = document.createElement("p");
    copyP.textContent = "🚀 Rock The Code 🚀";
    copyDiv.append(copyP);
    footer.append(ul, copyDiv);

    const app = document.querySelector("#app");
    app.appendChild(footer);
};