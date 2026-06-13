// Application State
const state = {
    activePinId: 1,
    pinsData: [
        {
            id: 1,
            topHeader: "ASSIGNMENT",
            title: "The Ultimate Guide:",
            scriptTitle: "Jaipur Forts",
            description: "A complete travel itinerary covering the historic palaces, ticket pricing, and photo spots in Jaipur.",
            handle: "@travelguide",
            primaryColor: "#B35D3E", // Terracotta
            secondaryColor: "#DDA15E", // Sand Gold
            bgColor: "#FEFAE0", // Warm Cream
            titleFontFamily: "'Playfair Display', serif",
            scriptFontFamily: "'Dancing Script', cursive",
            titleFontSize: 34,
            mainImg: "assets/rajasthan_jaipur_bg.png",
            inset1: "assets/jaipur_inset_1.png",
            inset2: "assets/rajasthan_jaisalmer_bg.png"
        },
        {
            id: 2,
            topHeader: "ASSIGNMENT",
            title: "5 Key Skills for",
            scriptTitle: "Tech Professionals",
            description: "Master these technical and communication competencies to stand out in a competitive job market.",
            handle: "@careerinsights",
            primaryColor: "#3E5340", // Forest Green
            secondaryColor: "#B58D3D", // Gold
            bgColor: "#F7F5EE", // Cream
            titleFontFamily: "'Outfit', sans-serif",
            scriptFontFamily: "'Dancing Script', cursive",
            titleFontSize: 34,
            mainImg: "assets/college_aftermath_bg.png",
            inset1: "assets/college_inset_1.png",
            inset2: "assets/college_inset_2.png"
        },
        {
            id: 3,
            topHeader: "ASSIGNMENT",
            title: "Exploring the Golden",
            scriptTitle: "Desert Dunes",
            description: "Tips for booking camel safaris, stargazing, and packing essentials for desert camping.",
            handle: "@adventurelife",
            primaryColor: "#2E3944", // Charcoal
            secondaryColor: "#E60023", // Crimson Red
            bgColor: "#F0F2F5", // Slate
            titleFontFamily: "'Playfair Display', serif",
            scriptFontFamily: "'Dancing Script', cursive",
            titleFontSize: 34,
            mainImg: "assets/rajasthan_jaisalmer_bg.png",
            inset1: "assets/jaipur_inset_1.png",
            inset2: "assets/rajasthan_jaipur_bg.png"
        }
    ]
};

// DOM Elements
let elements = {};

function initDOMElements() {
    elements = {
        themeToggleBtn: document.getElementById('theme-toggle'),
        pinSelector: document.getElementById('pin-selector'),
        topHeaderInput: document.getElementById('top-header-input'),
        titleInput: document.getElementById('title-input'),
        scriptTitleInput: document.getElementById('script-title-input'),
        descriptionInput: document.getElementById('description-input'),
        handleInput: document.getElementById('handle-input'),
        
        // Style inputs
        colorPrimary: document.getElementById('color-primary'),
        colorPrimaryText: document.getElementById('color-primary-text'),
        colorSecondary: document.getElementById('color-secondary'),
        colorSecondaryText: document.getElementById('color-secondary-text'),
        colorBg: document.getElementById('color-bg'),
        colorBgText: document.getElementById('color-bg-text'),
        titleFontSelector: document.getElementById('title-font-selector'),
        scriptFontSelector: document.getElementById('script-font-selector'),
        titleSizeSlider: document.getElementById('title-size-slider'),
        sizeValDisplay: document.getElementById('size-val'),
        
        // File Uploads
        mainImageUpload: document.getElementById('main-image-upload'),
        inset1Upload: document.getElementById('inset-1-upload'),
        inset2Upload: document.getElementById('inset-2-upload'),
        
        // Actions
        downloadSelectedBtn: document.getElementById('download-selected-btn'),
        deleteSelectedBtn: document.getElementById('delete-selected-btn'),
        downloadAllBtn: document.getElementById('download-all-btn'),
        addPinHeaderBtn: document.getElementById('add-pin-header-btn'),
        addPinGridBtn: document.getElementById('add-pin-grid-btn'),
        exportOverlay: document.getElementById('export-overlay'),
        pinsContainer: document.getElementById('pins-container'),
        
        // Tabs
        tabBtns: document.querySelectorAll('.tab-btn'),
        tabContents: document.querySelectorAll('.tab-content'),
        
        // Click-to-apply presets & ideas
        presetThemeBtns: document.querySelectorAll('.preset-theme-btn'),
        ideaItems: document.querySelectorAll('.idea-item')
    };
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initDOMElements();
    setupEventListeners();
    renderAllPins();
    populatePinDropdown();
    selectPin(state.pinsData[0].id);
    applyStoredTheme();
});

// Populate dropdown selector dynamically
function populatePinDropdown() {
    elements.pinSelector.innerHTML = '';
    state.pinsData.forEach((pin, index) => {
        const option = document.createElement('option');
        option.value = pin.id;
        const displayName = pin.scriptTitle ? pin.scriptTitle : `Untitled Pin ${index + 1}`;
        option.innerText = `Pin ${index + 1}: ${pin.title.slice(0, 15)} ${displayName.slice(0, 15)}`;
        elements.pinSelector.appendChild(option);
    });
    elements.pinSelector.value = state.activePinId;
}

// Render the entire grid dynamically
function renderAllPins() {
    elements.pinsContainer.innerHTML = '';
    
    state.pinsData.forEach((pin, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = `pin-card-wrapper ${state.activePinId === pin.id ? 'active-edit' : ''}`;
        wrapper.setAttribute('data-pin-id', pin.id);
        
        wrapper.innerHTML = `
            <div class="pin-card-badge">Editing Pin ${index + 1}</div>
            <div class="pin-container" id="pin-${pin.id}" style="--pin-primary: ${pin.primaryColor}; --pin-secondary: ${pin.secondaryColor}; --pin-bg: ${pin.bgColor};">
                <!-- Top Header: Title is ASSIGNMENT in the top -->
                <div class="pin-header">${pin.topHeader}</div>
                
                <div class="pin-canvas">
                    <!-- Open circle dot patterns -->
                    <div class="dots dots-top-left">
                        <span></span><span></span><span></span><span></span>
                    </div>
                    <div class="dots dots-top-right">
                        <span></span><span></span><span></span><span></span>
                    </div>
                    <div class="dots dots-bottom-left">
                        <span></span><span></span><span></span><span></span>
                    </div>

                    <!-- Decorative Arcs -->
                    <div class="shape shape-gold-arc-tr"></div>
                    <div class="shape shape-green-arc-mr"></div>
                    <div class="shape shape-gold-outline-mr"></div>

                    <!-- Text Content Group -->
                    <div class="pin-text-group">
                        <h2 class="pin-main-title" style="font-family: ${pin.titleFontFamily}; font-size: ${pin.titleFontSize}px;">${pin.title}</h2>
                        <h3 class="pin-script-title" style="font-family: ${pin.scriptFontFamily};">${pin.scriptTitle}</h3>
                    </div>

                    <!-- Inset Images Group -->
                    <div class="pin-insets">
                        <div class="inset-img-wrapper">
                            <img class="pin-inset-img-1" src="${pin.inset1}" alt="Inset 1">
                        </div>
                        <div class="inset-img-wrapper">
                            <img class="pin-inset-img-2" src="${pin.inset2}" alt="Inset 2">
                        </div>
                    </div>

                    <!-- Bottom Right Main Image -->
                    <img class="pin-main-img" src="${pin.mainImg}" alt="Main photo">

                    <!-- Overlapping Description Card -->
                    <div class="pin-desc-card">
                        <p class="pin-description">${pin.description}</p>
                        <span class="pin-handle">${pin.handle}</span>
                    </div>
                </div>
            </div>
            <div class="card-controls">
                <button class="btn btn-secondary btn-sm edit-btn"><i class="fa-solid fa-pen"></i> Edit</button>
                <button class="btn btn-primary btn-sm download-btn"><i class="fa-solid fa-download"></i> Download</button>
            </div>
        `;
        
        // Add events to dynamically created buttons
        wrapper.querySelector('.edit-btn').addEventListener('click', () => {
            selectPin(pin.id);
        });
        wrapper.querySelector('.download-btn').addEventListener('click', () => {
            downloadPin(pin.id);
        });
        
        elements.pinsContainer.appendChild(wrapper);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Theme Toggle
    elements.themeToggleBtn.addEventListener('click', toggleTheme);

    // Tab Switcher
    elements.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.tabBtns.forEach(b => b.classList.remove('active'));
            elements.tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const contentId = btn.getAttribute('data-tab');
            document.getElementById(contentId).classList.add('active');
        });
    });

    // Pin Selection via Dropdown
    elements.pinSelector.addEventListener('change', (e) => {
        selectPin(parseInt(e.target.value));
    });

    // Create New Pin Actions
    elements.addPinHeaderBtn.addEventListener('click', createNewPin);
    elements.addPinGridBtn.addEventListener('click', createNewPin);

    // Delete Active Pin
    elements.deleteSelectedBtn.addEventListener('click', deleteActivePin);

    // Live Content Customization Listeners
    elements.topHeaderInput.addEventListener('input', (e) => {
        updateActivePinData('topHeader', e.target.value);
        renderPinCard(state.activePinId);
    });
    elements.titleInput.addEventListener('input', (e) => {
        updateActivePinData('title', e.target.value);
        renderPinCard(state.activePinId);
        populatePinDropdown(); // Update dropdown text
    });
    elements.scriptTitleInput.addEventListener('input', (e) => {
        updateActivePinData('scriptTitle', e.target.value);
        renderPinCard(state.activePinId);
        populatePinDropdown(); // Update dropdown text
    });
    elements.descriptionInput.addEventListener('input', (e) => {
        updateActivePinData('description', e.target.value);
        renderPinCard(state.activePinId);
    });
    elements.handleInput.addEventListener('input', (e) => {
        updateActivePinData('handle', e.target.value);
        renderPinCard(state.activePinId);
    });

    // File Image Upload Listeners
    elements.mainImageUpload.addEventListener('change', (e) => handleImageUpload(e, 'mainImg'));
    elements.inset1Upload.addEventListener('change', (e) => handleImageUpload(e, 'inset1'));
    elements.inset2Upload.addEventListener('change', (e) => handleImageUpload(e, 'inset2'));

    // Dynamic Color pickers
    elements.colorPrimary.addEventListener('input', (e) => {
        const color = e.target.value;
        elements.colorPrimaryText.value = color;
        updateActivePinData('primaryColor', color);
        renderPinCard(state.activePinId);
    });
    elements.colorPrimaryText.addEventListener('input', (e) => {
        const color = e.target.value;
        if (/^#[0-9A-F]{6}$/i.test(color)) {
            elements.colorPrimary.value = color;
            updateActivePinData('primaryColor', color);
            renderPinCard(state.activePinId);
        }
    });

    elements.colorSecondary.addEventListener('input', (e) => {
        const color = e.target.value;
        elements.colorSecondaryText.value = color;
        updateActivePinData('secondaryColor', color);
        renderPinCard(state.activePinId);
    });
    elements.colorSecondaryText.addEventListener('input', (e) => {
        const color = e.target.value;
        if (/^#[0-9A-F]{6}$/i.test(color)) {
            elements.colorSecondary.value = color;
            updateActivePinData('secondaryColor', color);
            renderPinCard(state.activePinId);
        }
    });

    elements.colorBg.addEventListener('input', (e) => {
        const color = e.target.value;
        elements.colorBgText.value = color;
        updateActivePinData('bgColor', color);
        renderPinCard(state.activePinId);
    });
    elements.colorBgText.addEventListener('input', (e) => {
        const color = e.target.value;
        if (/^#[0-9A-F]{6}$/i.test(color)) {
            elements.colorBg.value = color;
            updateActivePinData('bgColor', color);
            renderPinCard(state.activePinId);
        }
    });

    // Font selection bindings
    elements.titleFontSelector.addEventListener('change', (e) => {
        updateActivePinData('titleFontFamily', e.target.value);
        renderPinCard(state.activePinId);
    });

    elements.scriptFontSelector.addEventListener('change', (e) => {
        updateActivePinData('scriptFontFamily', e.target.value);
        renderPinCard(state.activePinId);
    });

    elements.titleSizeSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        elements.sizeValDisplay.innerText = `${val}px`;
        updateActivePinData('titleFontSize', parseInt(val));
        renderPinCard(state.activePinId);
    });

    // Preset theme buttons
    elements.presetThemeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const primary = btn.getAttribute('data-theme-primary');
            const secondary = btn.getAttribute('data-theme-secondary');
            const bg = btn.getAttribute('data-theme-bg');
            
            const activePin = getActivePin();
            activePin.primaryColor = primary;
            activePin.secondaryColor = secondary;
            activePin.bgColor = bg;
            
            // Reload into fields and refresh DOM
            loadPinDataToEditor(state.activePinId);
            renderPinCard(state.activePinId);
        });
    });

    // Ideas library click-to-apply helper
    elements.ideaItems.forEach(item => {
        item.addEventListener('click', () => {
            const activePin = getActivePin();
            activePin.title = item.getAttribute('data-title');
            activePin.scriptTitle = item.getAttribute('data-script');
            activePin.description = item.getAttribute('data-desc');
            activePin.handle = item.getAttribute('data-handle');
            
            // Reload fields and render
            loadPinDataToEditor(state.activePinId);
            renderPinCard(state.activePinId);
            populatePinDropdown();
        });
    });

    // Global Downloads
    elements.downloadSelectedBtn.addEventListener('click', () => {
        downloadPin(state.activePinId);
    });

    elements.downloadAllBtn.addEventListener('click', downloadAllPins);
}

// Switch active pin in the board
function selectPin(pinId) {
    state.activePinId = pinId;
    elements.pinSelector.value = pinId;
    
    // Highlight active edit card wrappers
    const wrappers = document.querySelectorAll('.pin-card-wrapper');
    wrappers.forEach(wrapper => {
        const id = parseInt(wrapper.getAttribute('data-pin-id'));
        if (id === pinId) {
            wrapper.classList.add('active-edit');
        } else {
            wrapper.classList.remove('active-edit');
        }
    });

    loadPinDataToEditor(pinId);
}

// Get the active pin object from the array
function getActivePin() {
    return state.pinsData.find(pin => pin.id === state.activePinId);
}

// Load pin values into sidebar inputs
function loadPinDataToEditor(pinId) {
    const data = state.pinsData.find(pin => pin.id === pinId);
    if (!data) return;
    
    // Text inputs
    elements.topHeaderInput.value = data.topHeader;
    elements.titleInput.value = data.title;
    elements.scriptTitleInput.value = data.scriptTitle;
    elements.descriptionInput.value = data.description;
    elements.handleInput.value = data.handle;

    // Color pickers
    elements.colorPrimary.value = data.primaryColor;
    elements.colorPrimaryText.value = data.primaryColor;
    elements.colorSecondary.value = data.secondaryColor;
    elements.colorSecondaryText.value = data.secondaryColor;
    elements.colorBg.value = data.bgColor;
    elements.colorBgText.value = data.bgColor;

    // Typography
    elements.titleFontSelector.value = data.titleFontFamily;
    elements.scriptFontSelector.value = data.scriptFontFamily;
    elements.titleSizeSlider.value = data.titleFontSize;
    elements.sizeValDisplay.innerText = `${data.titleFontSize}px`;

    // Reset uploader values
    elements.mainImageUpload.value = '';
    elements.inset1Upload.value = '';
    elements.inset2Upload.value = '';
}

// Update local state properties
function updateActivePinData(key, value) {
    const pin = getActivePin();
    if (pin) {
        pin[key] = value;
    }
}

// Re-render visual changes on a specific preview card in the DOM
function renderPinCard(pinId) {
    const pin = state.pinsData.find(p => p.id === pinId);
    const card = document.getElementById(`pin-${pinId}`);
    if (!pin || !card) return;

    // 1. Top Header Text
    card.querySelector('.pin-header').innerText = pin.topHeader;

    // 2. Main Title Text & Style
    const title = card.querySelector('.pin-main-title');
    title.innerText = pin.title;
    title.style.fontFamily = pin.titleFontFamily;
    title.style.fontSize = `${pin.titleFontSize}px`;

    // 3. Script Title Text & Style
    const script = card.querySelector('.pin-script-title');
    script.innerText = pin.scriptTitle;
    script.style.fontFamily = pin.scriptFontFamily;

    // 4. Description Text
    card.querySelector('.pin-description').innerText = pin.description;

    // 5. Handle
    card.querySelector('.pin-handle').innerText = pin.handle;

    // 6. Image updates
    card.querySelector('.pin-main-img').src = pin.mainImg;
    card.querySelector('.pin-inset-img-1').src = pin.inset1;
    card.querySelector('.pin-inset-img-2').src = pin.inset2;

    // Apply inline CSS variable color themes
    card.style.setProperty('--pin-primary', pin.primaryColor);
    card.style.setProperty('--pin-secondary', pin.secondaryColor);
    card.style.setProperty('--pin-bg', pin.bgColor);
}

// Handler: Convert uploaded files into Object URLs
function handleImageUpload(e, key) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateActivePinData(key, url);
    renderPinCard(state.activePinId);
}

// Create and insert a new custom Pin
function createNewPin() {
    // Generate a unique incremental ID
    const newId = state.pinsData.length > 0 ? Math.max(...state.pinsData.map(p => p.id)) + 1 : 1;
    
    // Define a new template card with default parameters
    const newPin = {
        id: newId,
        topHeader: "ASSIGNMENT",
        title: "Create Your Own:",
        scriptTitle: "Custom Pin Design",
        description: "Click below to upload your own main background photo and left/right inset squares, and edit colors.",
        handle: "@yourbrandhandle",
        primaryColor: "#3E5340",
        secondaryColor: "#B58D3D",
        bgColor: "#F7F5EE",
        titleFontFamily: "'Outfit', sans-serif",
        scriptFontFamily: "'Dancing Script', cursive",
        titleFontSize: 34,
        // Fallback to graduation workspace assets as default placeholders
        mainImg: "assets/college_aftermath_bg.png",
        inset1: "assets/college_inset_1.png",
        inset2: "assets/college_inset_2.png"
    };

    state.pinsData.push(newPin);
    
    // Re-render
    renderAllPins();
    populatePinDropdown();
    selectPin(newId);
    
    // Scroll to new pin card in grid
    document.getElementById(`pin-${newId}`).scrollIntoView({ behavior: 'smooth' });
}

// Delete selected Pin
function deleteActivePin() {
    if (state.pinsData.length <= 1) {
        alert("Board Error: You must have at least one Pin remaining on your design board!");
        return;
    }

    if (!confirm("Are you sure you want to delete the selected pin? This action cannot be undone.")) {
        return;
    }

    const deleteIndex = state.pinsData.findIndex(pin => pin.id === state.activePinId);
    state.pinsData.splice(deleteIndex, 1);

    // Choose next active pin
    const nextActiveId = state.pinsData[0].id;
    
    renderAllPins();
    populatePinDropdown();
    selectPin(nextActiveId);
}

// Export a single Pin at exactly 1000px x 1500px resolution
function downloadPin(pinId) {
    return new Promise((resolve) => {
        const pin = state.pinsData.find(p => p.id === pinId);
        if (!pin) {
            resolve();
            return;
        }

        // Validation: Verify title contains "ASSIGNMENT" in top header
        if (!pin.topHeader.toUpperCase().includes('ASSIGNMENT')) {
            alert('CRITICAL: The Pinterest Pin top title MUST contain the word "ASSIGNMENT". Please update the top header to proceed.');
            resolve();
            return;
        }

        // Show Export Loader
        elements.exportOverlay.classList.add('active');
        
        // 1. Grab original pin container
        const originalPin = document.getElementById(`pin-${pinId}`);
        
        // 2. Clone the element
        const exportClone = originalPin.cloneNode(true);
        
        // 3. Add 'exporting' class to apply high-resolution CSS rules (1000x1500px)
        exportClone.classList.add('exporting');
        
        // 4. Append to body temporarily out of view
        document.body.appendChild(exportClone);
        
        // Ensure styles apply and images resolve correctly
        setTimeout(() => {
            html2canvas(exportClone, {
                width: 1000,
                height: 1500,
                scale: 1, // Capture at 1:1 of our target 1000x1500px dimensions
                useCORS: true,
                allowTaint: true,
                logging: true,
                backgroundColor: '#ffffff'
            }).then(canvas => {
                // Convert to file and download
                const link = document.createElement('a');
                // Clean the title for safe file naming
                const cleanTitle = pin.title.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 15);
                link.download = `ASSIGNMENT_Pin_${pinId}_${cleanTitle}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();
                
                // Cleanup
                document.body.removeChild(exportClone);
                elements.exportOverlay.classList.remove('active');
                resolve();
            }).catch(err => {
                console.error('Export failed:', err);
                alert('Failed to generate high-resolution PNG image.');
                if (document.body.contains(exportClone)) {
                    document.body.removeChild(exportClone);
                }
                elements.exportOverlay.classList.remove('active');
                resolve();
            });
        }, 1200); // 1.2s timeout to ensure layouts paint
    });
}

// Download all board pins sequentially
async function downloadAllPins() {
    if (state.pinsData.length === 0) return;

    elements.exportOverlay.querySelector('h3').innerText = "Generating All Pins...";
    elements.exportOverlay.querySelector('p').innerText = "Exporting designs sequentially at 1000x1500px. Please wait...";
    
    // Download sequential to prevent browser pop-up blocking
    for (let i = 0; i < state.pinsData.length; i++) {
        const pin = state.pinsData[i];
        selectPin(pin.id);
        await downloadPin(pin.id);
        // Add a brief timeout before starting the next download
        await new Promise(r => setTimeout(r, 600));
    }
    
    // Reset loader text
    elements.exportOverlay.querySelector('h3').innerText = "Generating High-Resolution Image...";
    elements.exportOverlay.querySelector('p').innerText = "Rendering pin in high definition (1000 x 1500px). Please wait...";
}

// Theme management
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-mode');
    
    if (isDark) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        elements.themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('pin-theme', 'light');
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        elements.themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem('pin-theme', 'dark');
    }
}

function applyStoredTheme() {
    const stored = localStorage.getItem('pin-theme');
    const body = document.body;
    
    if (stored === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        elements.themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        elements.themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    
    // Initial card colors rendering
    state.pinsData.forEach(pin => {
        renderPinCard(pin.id);
    });
}
