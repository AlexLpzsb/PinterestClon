import "./_button.scss";

export const Button = ({ text, className, id, fnc = () => {} }) => {
    const button = document.createElement("button");
    button.classList.add("common_button");

    if (className) button.classList.add(className);
    if (id) button.id = id;
    if (text) button.textContent = text;

    button.addEventListener("click", fnc);
    return button;
};