import './_gallery.scss';

const randomDate = () => {
    const day = Math.floor(Math.random() * 29) + 1;
    const month = Math.floor(Math.random() * 12) + 1;
    const year = 2024; 
    return `${day}/${month}/${year}`;
};

export const Gallery = (data) => {
    const container = document.querySelector('#main-gallery-box');

    container.innerHTML = '';
    container.className = 'gallery-container';

    data.forEach((pin) => {
        const article = document.createElement('article');
        article.className = 'pin-card';

        let likesHTML = '';
        if (pin.likes > 0) {
        likesHTML = `
            <div class="indicator top-right">
            <span class="icon">❤️</span>
            ${pin.likes}
            </div>
            `;
        }

        const date = randomDate();

        article.innerHTML = `
        <div class="image-container">
            <img src="${pin.urls.regular}" alt="${pin.alt_description || 'Imagen de Unsplash'}" class="main-img">
            
            <div class="overlay">
            ${likesHTML}
            <a href="${pin.links.html}" target="_blank" class="visit-button">Visitar</a>
            </div>

            <div class="avatar-container">
            <img src="${pin.user.profile_image.medium}" alt="Avatar de ${pin.user.name}" class="avatar-img">
            </div>
        </div>

        <div class="pin-info">
            <h3 class="author-name">${pin.user.name}</h3>
            <p class="pin-date">
            <img src="/img/share.png" alt="Compartir" class="share"> 
            ${date}
            </p>
        </div>
        `;
        container.appendChild(article);
    });
};