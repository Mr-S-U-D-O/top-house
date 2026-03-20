const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
const GALLERY_JSON = path.join(DATA_DIR, 'gallery.json');
const ROOMS_JSON = path.join(DATA_DIR, 'rooms.json');

const GALLERY_HTML = path.join(__dirname, '../gallery.html');
const INDEX_HTML = path.join(__dirname, '../index.html');
const ACCOM_HTML = path.join(__dirname, '../accommodation.html');
const ROOM_TPL = path.join(__dirname, '../room-details-template.html');
const ROOMS_DIR = path.join(__dirname, '../rooms');

function injectData(html, id, data) {
    const jsonInjection = `<script id="${id}" type="application/json">${JSON.stringify(data)}</script>`;
    if (html.includes(`<script id="${id}"`)) {
        return html.replace(new RegExp(`<script id="${id}"[\\s\\S]*?<\\/script>`), jsonInjection);
    } else {
        return html.replace('</body>', `${jsonInjection}\n</body>`);
    }
}

function injectContent(html, startMarker, endMarker, content) {
    if (html.includes(startMarker) && html.includes(endMarker)) {
        const regex = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
        return html.replace(regex, `${startMarker}\n${content}\n${endMarker}`);
    }
    return html;
}

function buildGallery() {
    try {
        const rawData = fs.readFileSync(GALLERY_JSON, 'utf8');
        const images = JSON.parse(rawData);
        let html = fs.readFileSync(GALLERY_HTML, 'utf8');

        html = injectData(html, 'gallery-data', images);

        const firstPageItems = images.slice(0, 8).map(img => `
            <div class="gallery-item" data-category="${img.category}">
                <img class="gallery-img ${img.aspect || ''}" alt="${img.alt}" data-alt="${img.dataAlt}" src="${img.src}"/>
                <div class="gallery-overlay">
                    <p class="gallery-caption">${img.caption}</p>
                </div>
            </div>`).join('\n');

        html = injectContent(html, '<!-- MASONRY_START -->', '<!-- MASONRY_END -->', firstPageItems);
        fs.writeFileSync(GALLERY_HTML, html);
        console.log('Gallery built successfully!');
    } catch (err) {
        console.error('Error building gallery:', err);
    }
}

function buildIndexRooms(rooms) {
    try {
        let html = fs.readFileSync(INDEX_HTML, 'utf8');
        html = injectData(html, 'rooms-data', rooms);

        const firstPageItems = rooms.slice(0, 4).map(room => `
            <div class="room-card">
                <div class="room-img-wrap">
                    <img alt="${room.name}" src="${room.image}"/>
                    ${room.badge ? `<div class="room-badge">${room.badge}</div>` : ''}
                </div>
                <div class="room-info">
                    <div>
                        <h4 class="room-name">${room.name}</h4>
                        <p class="room-features">${room.shortFeatures}</p>
                    </div>
                    <div class="room-price-box">
                        ${room.oldPrice ? `<p class="room-price-old">${room.oldPrice}</p>` : ''}
                        <p class="room-price">${room.price} <span>/night</span></p>
                    </div>
                </div>
                <div style="display:flex; gap:0.5rem">
                    <button class="room-btn btn-room-book" onclick="window.location.href='index.html#checkInDate'">Check Availability</button>
                    <button class="room-btn btn-outline" onclick="window.location.href='rooms/${room.id}.html'">View Details</button>
                </div>
            </div>
        `).join('\n');

        html = injectContent(html, '<!-- INDEX_ROOMS_START -->', '<!-- INDEX_ROOMS_END -->', firstPageItems);
        fs.writeFileSync(INDEX_HTML, html);
        console.log('Index rooms built successfully!');
    } catch (err) {
        console.error('Error building index rooms:', err);
    }
}

function buildAccomRooms(rooms) {
    try {
        let html = fs.readFileSync(ACCOM_HTML, 'utf8');
        html = injectData(html, 'rooms-data', rooms);

        const firstPageItems = rooms.slice(0, 6).map(room => `
            <div class="room-bento-card">
                <div class="room-bento-img">
                    <img alt="${room.name}" src="${room.image}"/>
                </div>
                <div class="room-bento-content">
                    <div class="room-bento-header">
                        <h3 class="room-bento-title">${room.name}</h3>
                        ${room.badge ? `<span class="${room.badgeClass || 'room-bento-badge-1'}">${room.badge}</span>` : ''}
                    </div>
                    <p class="room-bento-desc">${room.description}</p>
                    <div class="room-bento-amenities">
                        ${room.amenities.map(am => `
                            <div class="room-bento-amenity">
                                <span class="material-symbols-outlined room-bento-icon">${am.icon}</span>
                                <span>${am.text}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="display:flex; gap:0.5rem; margin-top: 1rem">
                        <button class="room-bento-btn" onclick="window.location.href='index.html#checkInDate'" style="flex: 1">Check Availability</button>
                        <button class="room-bento-btn btn-outline" onclick="window.location.href='rooms/${room.id}.html'" style="flex: 1; background: transparent; color: var(--on-surface); border: 1px solid var(--outline)">View Details</button>
                    </div>
                </div>
            </div>
        `).join('\n');

        html = injectContent(html, '<!-- ACC_ROOMS_START -->', '<!-- ACC_ROOMS_END -->', firstPageItems);
        fs.writeFileSync(ACCOM_HTML, html);
        console.log('Accommodation rooms built successfully!');
    } catch (err) {
        console.error('Error building accommodation rooms:', err);
    }
}

function buildRoomPages(rooms) {
    try {
        if (!fs.existsSync(ROOMS_DIR)) {
            fs.mkdirSync(ROOMS_DIR);
        }
        const tpl = fs.readFileSync(ROOM_TPL, 'utf8');

        rooms.forEach(room => {
            let html = tpl;
            html = html.replace(/{{ROOM_NAME}}/g, room.name);
            html = html.replace(/{{ROOM_IMAGE}}/g, room.image);
            html = html.replace(/{{ROOM_PRICE}}/g, room.price);
            html = html.replace(/{{ROOM_DESCRIPTION}}/g, room.description || '');
            html = html.replace(/{{ROOM_LONG_DESC}}/g, room.longDescription || room.description || '');
            html = html.replace(/{{ROOM_BADGE}}/g, room.badge || '');
            html = html.replace(/{{ROOM_SHORT_FEATURES}}/g, room.shortFeatures || '');
            
            const amenitiesHtml = (room.amenities || []).map(am => `
                <div class="rd-amenity-item">
                    <span class="material-symbols-outlined">${am.icon}</span>
                    <span>${am.text}</span>
                </div>
            `).join('\n');
            html = html.replace(/{{ROOM_AMENITIES}}/g, amenitiesHtml);

            const highlightsHtml = (room.highlights || []).map(hl => `
                <div class="rd-highlight-item">
                    <span class="material-symbols-outlined">check_circle</span>
                    <span>${hl}</span>
                </div>
            `).join('\n');
            html = html.replace(/{{ROOM_HIGHLIGHTS}}/g, highlightsHtml);

            const galleryHtml = (room.galleryImages || []).map(img => `
                <div class="rd-gallery-item">
                    <img src="${img}" alt="Gallery item" loading="lazy">
                </div>
            `).join('\n');
            html = html.replace(/{{ROOM_GALLERY}}/g, galleryHtml);

            fs.writeFileSync(path.join(ROOMS_DIR, `${room.id}.html`), html);
        });
        console.log('Room pages built successfully!');
    } catch (err) {
        console.error('Error building room pages:', err);
    }
}

function buildAll() {
    buildGallery();
    
    try {
        const rawRooms = fs.readFileSync(ROOMS_JSON, 'utf8');
        const rooms = JSON.parse(rawRooms);
        buildIndexRooms(rooms);
        buildAccomRooms(rooms);
        buildRoomPages(rooms);
    } catch(e) {
        console.error('Error parsing rooms data', e);
    }
}

buildAll();
