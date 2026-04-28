import "./UserLink.scss";
import { Button } from "../../../../elements/Button/Button.js";

export const UserLink = ({ id, img, alt }) => {
    const li = document.createElement("li");
    li.classList.add("user-menu-item");

    const iconImg = document.createElement("img");
    iconImg.src = img;
    iconImg.alt = alt;
    iconImg.classList.add("icon-img"); 

    const actionButton = Button({
        id: id,
        className: "icon-button" 
    });

    actionButton.append(iconImg);
    li.append(actionButton);

    return li;
};