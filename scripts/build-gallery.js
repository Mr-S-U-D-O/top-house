const fs = require('fs');
const path = require('path');

const JSON_PATH = path.join(__dirname, '../gallery.json');
const HTML_PATH = path.join(__dirname, '../gallery.html');

function buildGallery() {
    try {
        const rawData = fs.readFileSync(JSON_PATH, 'utf8');
        const images = JSON.parse(rawData);

        let html = fs.readFileSync(HTML_PATH, 'utf8');

        // Prepare the Masonry logic
        // We will keep enough items for the first page in the HTML, 
        // but we'll also inject the full JSON data as a global variable 
        // so client-side pagination can work smoothly.

        const jsonInjection = `<script id="gallery-data" type="application/json">${JSON.stringify(images)}</script>`;
        
        // Replace or add the JSON injection
        if (html.includes('<script id="gallery-data"')) {
            html = html.replace(/<script id="gallery-data"[\s\S]*?<\/script>/, jsonInjection);
        } else {
            html = html.replace('</body>', `${jsonInjection}\n</body>`);
        }

        // We also want to make sure the gallery-masonry container is ready for dynamic loading
        // For SEO, we can render the first 6-8 items statically
        const firstPageItems = images.slice(0, 8).map(img => `
            <div class="gallery-item" data-category="${img.category}">
                <img class="gallery-img ${img.aspect || ''}" alt="${img.alt}" data-alt="${img.dataAlt}" src="${img.src}"/>
                <div class="gallery-overlay">
                    <p class="gallery-caption">${img.caption}</p>
                </div>
            </div>`).join('\n');

        const masonryStartMarker = '<!-- MASONRY_START -->';
        const masonryEndMarker = '<!-- MASONRY_END -->';

        if (html.includes(masonryStartMarker) && html.includes(masonryEndMarker)) {
            const regex = new RegExp(`${masonryStartMarker}[\\s\\S]*?${masonryEndMarker}`);
            html = html.replace(regex, `${masonryStartMarker}\n${firstPageItems}\n${masonryEndMarker}`);
        } else {
            // If markers don't exist, we wrap the current content (first run)
            html = html.replace('<div class="gallery-masonry">', `<div class="gallery-masonry">\n${masonryStartMarker}`);
            html = html.replace('</div>\n\n        <!-- Call to Action -->', `${masonryEndMarker}\n        </div>\n\n        <!-- Call to Action -->`);
            // Recurse once to apply the items
            fs.writeFileSync(HTML_PATH, html);
            return buildGallery();
        }

        fs.writeFileSync(HTML_PATH, html);
        console.log('Gallery built successfully!');
    } catch (err) {
        console.error('Error building gallery:', err);
    }
}

buildGallery();
