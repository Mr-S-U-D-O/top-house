function initPagination(containerId, targetSelector, itemsPerPage, type) {
    const paginationContainer = document.getElementById(containerId);
    const targetContainer = document.querySelector(targetSelector);
    
    if (!paginationContainer || !targetContainer) return;

    let data = [];
    try {
        const scriptElement = document.getElementById('rooms-data') || document.getElementById('gallery-data');
        if (scriptElement) {
            data = JSON.parse(scriptElement.textContent);
        }
    } catch (e) {
        console.error('Failed to parse injected JSON data', e);
        return;
    }

    if (data.length <= itemsPerPage) {
        paginationContainer.style.display = 'none';
        return;
    }

    const totalPages = Math.ceil(data.length / itemsPerPage);
    let currentPage = 1;

    function renderControls() {
        paginationContainer.innerHTML = '';
        
        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = 'page-btn page-nav-btn material-symbols-outlined';
        prevBtn.innerHTML = 'chevron_left';
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => { if (currentPage > 1) goToPage(currentPage - 1); };
        paginationContainer.appendChild(prevBtn);

        // Page buttons
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
            btn.textContent = i;
            btn.onclick = () => goToPage(i);
            paginationContainer.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'page-btn page-nav-btn material-symbols-outlined';
        nextBtn.innerHTML = 'chevron_right';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.onclick = () => { if (currentPage < totalPages) goToPage(currentPage + 1); };
        paginationContainer.appendChild(nextBtn);
    }

    function renderItems(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageItems = data.slice(start, end);

        let html = '';
        if (type === 'index') {
            html = pageItems.map(room => `
                <div class="room-card" style="animation: fade-in 0.4s ease-out forwards;">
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
            `).join('');
        } else if (type === 'acc') {
            html = pageItems.map(room => `
                <div class="room-bento-card" style="animation: fade-in 0.4s ease-out forwards;">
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
            `).join('');
        }

        // Keep the markers intact
        let markersStart = type === 'index' ? '<!-- INDEX_ROOMS_START -->' : '<!-- ACC_ROOMS_START -->';
        let markersEnd = type === 'index' ? '<!-- INDEX_ROOMS_END -->' : '<!-- ACC_ROOMS_END -->';
        
        targetContainer.innerHTML = `${markersStart}\n${html}\n${markersEnd}`;
    }

    function goToPage(page) {
        currentPage = page;
        renderControls();
        renderItems(page);
        // smooth scroll back to top of container
        targetContainer.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    renderControls();
}
