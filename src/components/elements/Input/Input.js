import "./_input.scss";

export const Input = ({ type = "text", id, name, placeholder, className }) => {
    const input = document.createElement("input");

    input.type = type;
    if (id) input.id = id;
    if (name) input.name = name;
    if (placeholder) input.placeholder = placeholder;
    if (className) input.classList.add(className);

    return input;
};