import "./main.scss";
import { Header } from "./components/layouts/Header/Header";
import { Gallery } from "./components/layouts/Gallery/Gallery";
import { Footer } from "./components/layouts/Footer/Footer";

const ACCESS_KEY = "ey4qLk0U9YMEGisgjSkIpt1OBaClqCDzvXDRtH1J4yw";

const loadRandomPhotos = async () => {
    try {
        const response = await fetch(
            `https://api.unsplash.com/photos/random?count=30&query=coding&client_id=${ACCESS_KEY}`
        );
        const data = await response.json();
        Gallery(data);
    } catch (error) {
        console.error("Algo ha fallado:", error);
    }
};

const searchPhotos = async (query) => {
    try {
        const response = await fetch(
            `https://api.unsplash.com/search/photos?page=1&query=${query}&per_page=30&client_id=${ACCESS_KEY}`
        );
        const data = await response.json();
        Gallery(data.results);
    } catch (error) {
        console.error("Algo ha fallado:", error);
    }
};

Header(searchPhotos, loadRandomPhotos);

const app = document.querySelector("#app");
const mainContent = document.createElement("main");

mainContent.id = "main-gallery-box";
app.appendChild(mainContent);

Footer();
loadRandomPhotos();