import './_gallery.scss';

export const Gallery = (data) => {
    const container = document.querySelector('#main-gallery-box');

    container.innerHTML = '';
    container.className = 'gallery-container';

    data.forEach((pin) => {
        const article = document.createElement('article');
        article.className = 'pin-card';

        const imageContainer = document.createElement('div');
        imageContainer.className = 'image-container';

        const mainImg = document.createElement('img');
        mainImg.src = pin.urls.regular;
        mainImg.alt = pin.alt_description || 'Imagen de Unsplash';
        mainImg.className = 'main-img';

        const overlay = document.createElement('div');
        overlay.className = 'overlay';

        const likesIndicator = document.createElement('div');
        likesIndicator.className = 'indicator top-right';
        
        if (pin.likes > 0) {
            const likesSpan = document.createElement('span');
            const iconLike = document.createElement('span');
            iconLike.className = 'icon';
            iconLike.textContent = '❤️';
            likesSpan.append(iconLike, ` ${pin.likes}`);
            likesIndicator.appendChild(likesSpan);
        }

        const viewsIndicator = document.createElement('div');
        viewsIndicator.className = 'indicator top-left';
        
        const viewsSpan = document.createElement('span');
        const iconView = document.createElement('span');
        iconView.className = 'icon';
        iconView.textContent = '📷';
        viewsSpan.append(iconView, ` ${pin.views || 0}`); 
        viewsIndicator.appendChild(viewsSpan);

        const visitButton = document.createElement('a');
        visitButton.href = pin.links.html;
        visitButton.target = '_blank';
        visitButton.className = 'visit-button';
        visitButton.textContent = 'Visitar';

        overlay.append(viewsIndicator, likesIndicator, visitButton);

        const avatarContainer = document.createElement('div');
        avatarContainer.className = 'avatar-container';

        const avatarImg = document.createElement('img');
        avatarImg.src = pin.user.profile_image.medium;
        avatarImg.alt = `Avatar de ${pin.user.name}`;
        avatarImg.className = 'avatar-img';

        avatarContainer.appendChild(avatarImg);
        imageContainer.append(mainImg, overlay, avatarContainer);

        const pinInfo = document.createElement('div');
        pinInfo.className = 'pin-info';

        const authorName = document.createElement('h3');
        authorName.className = 'author-name';
        authorName.textContent = pin.user.name;

        const pinDate = document.createElement('p');
        pinDate.className = 'pin-date';

        const shareImg = document.createElement('img');
        shareImg.src = '/img/share.png';
        shareImg.alt = 'Compartir';
        shareImg.className = 'share';

        const fecha = new Date(pin.created_at);

        const day = fecha.getDate();
        const month = fecha.getMonth() + 1;
        const year = fecha.getFullYear();
        const realDate = `${day}/${month}/${year}`;

        pinDate.append(shareImg, ` ${realDate}`);
        pinInfo.append(authorName, pinDate);
        article.append(imageContainer, pinInfo);
        container.appendChild(article);
    });
};