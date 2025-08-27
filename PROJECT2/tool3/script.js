class InteractivePeriodicTable {
    constructor() {
        this.elements = this.initializeElements();
        this.currentFilter = 'all';
        this.quizMode = false;
        this.revealedElements = new Set();
        
        this.initializeElements();
        this.initializeDOMElements();
        this.bindEvents();
        this.renderPeriodicTable();
    }

    initializeElements() {
        // Database completo dei 118 elementi
        return [
            { number: 1, symbol: 'H', name: 'Idrogeno', mass: 1.008, category: 'nonmetal', period: 1, group: 1, row: 1, col: 1, 
              melt: -259.16, boil: -252.87, density: 0.08988, electronConfig: '1s¹', electronegativity: 2.20 },
            { number: 2, symbol: 'He', name: 'Elio', mass: 4.003, category: 'noble-gas', period: 1, group: 18, row: 1, col: 18, 
              melt: -272.20, boil: -268.93, density: 0.1786, electronConfig: '1s²', electronegativity: null },
            
            { number: 3, symbol: 'Li', name: 'Litio', mass: 6.94, category: 'alkali-metal', period: 2, group: 1, row: 2, col: 1, 
              melt: 180.50, boil: 1342, density: 0.534, electronConfig: '[He] 2s¹', electronegativity: 0.98 },
            { number: 4, symbol: 'Be', name: 'Berillio', mass: 9.012, category: 'alkaline-earth-metal', period: 2, group: 2, row: 2, col: 2, 
              melt: 1287, boil: 2468, density: 1.85, electronConfig: '[He] 2s²', electronegativity: 1.57 },
            { number: 5, symbol: 'B', name: 'Boro', mass: 10.81, category: 'metalloid', period: 2, group: 13, row: 2, col: 13, 
              melt: 2075, boil: 4000, density: 2.37, electronConfig: '[He] 2s² 2p¹', electronegativity: 2.04 },
            { number: 6, symbol: 'C', name: 'Carbonio', mass: 12.01, category: 'nonmetal', period: 2, group: 14, row: 2, col: 14, 
              melt: 3550, boil: 4027, density: 2.267, electronConfig: '[He] 2s² 2p²', electronegativity: 2.55 },
            { number: 7, symbol: 'N', name: 'Azoto', mass: 14.01, category: 'nonmetal', period: 2, group: 15, row: 2, col: 15, 
              melt: -210.00, boil: -195.79, density: 1.251, electronConfig: '[He] 2s² 2p³', electronegativity: 3.04 },
            { number: 8, symbol: 'O', name: 'Ossigeno', mass: 16.00, category: 'nonmetal', period: 2, group: 16, row: 2, col: 16, 
              melt: -218.79, boil: -182.95, density: 1.429, electronConfig: '[He] 2s² 2p⁴', electronegativity: 3.44 },
            { number: 9, symbol: 'F', name: 'Fluoro', mass: 19.00, category: 'halogen', period: 2, group: 17, row: 2, col: 17, 
              melt: -219.67, boil: -188.11, density: 1.696, electronConfig: '[He] 2s² 2p⁵', electronegativity: 3.98 },
            { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, category: 'noble-gas', period: 2, group: 18, row: 2, col: 18, 
              melt: -248.59, boil: -246.08, density: 0.9002, electronConfig: '[He] 2s² 2p⁶', electronegativity: null },

            { number: 11, symbol: 'Na', name: 'Sodio', mass: 22.99, category: 'alkali-metal', period: 3, group: 1, row: 3, col: 1, 
              melt: 97.794, boil: 883, density: 0.971, electronConfig: '[Ne] 3s¹', electronegativity: 0.93 },
            { number: 12, symbol: 'Mg', name: 'Magnesio', mass: 24.31, category: 'alkaline-earth-metal', period: 3, group: 2, row: 3, col: 2, 
              melt: 650, boil: 1090, density: 1.738, electronConfig: '[Ne] 3s²', electronegativity: 1.31 },
            { number: 13, symbol: 'Al', name: 'Alluminio', mass: 26.98, category: 'post-transition-metal', period: 3, group: 13, row: 3, col: 13, 
              melt: 660.32, boil: 2519, density: 2.70, electronConfig: '[Ne] 3s² 3p¹', electronegativity: 1.61 },
            { number: 14, symbol: 'Si', name: 'Silicio', mass: 28.09, category: 'metalloid', period: 3, group: 14, row: 3, col: 14, 
              melt: 1414, boil: 3265, density: 2.3296, electronConfig: '[Ne] 3s² 3p²', electronegativity: 1.90 },
            { number: 15, symbol: 'P', name: 'Fosforo', mass: 30.97, category: 'nonmetal', period: 3, group: 15, row: 3, col: 15, 
              melt: 44.15, boil: 280.5, density: 1.823, electronConfig: '[Ne] 3s² 3p³', electronegativity: 2.19 },
            { number: 16, symbol: 'S', name: 'Zolfo', mass: 32.07, category: 'nonmetal', period: 3, group: 16, row: 3, col: 16, 
              melt: 115.21, boil: 444.61, density: 2.067, electronConfig: '[Ne] 3s² 3p⁴', electronegativity: 2.58 },
            { number: 17, symbol: 'Cl', name: 'Cloro', mass: 35.45, category: 'halogen', period: 3, group: 17, row: 3, col: 17, 
              melt: -101.5, boil: -34.04, density: 3.2, electronConfig: '[Ne] 3s² 3p⁵', electronegativity: 3.16 },
            { number: 18, symbol: 'Ar', name: 'Argon', mass: 39.95, category: 'noble-gas', period: 3, group: 18, row: 3, col: 18, 
              melt: -189.35, boil: -185.85, density: 1.784, electronConfig: '[Ne] 3s² 3p⁶', electronegativity: null },

            // Periodo 4
            { number: 19, symbol: 'K', name: 'Potassio', mass: 39.10, category: 'alkali-metal', period: 4, group: 1, row: 4, col: 1, 
              melt: 63.5, boil: 759, density: 0.89, electronConfig: '[Ar] 4s¹', electronegativity: 0.82 },
            { number: 20, symbol: 'Ca', name: 'Calcio', mass: 40.08, category: 'alkaline-earth-metal', period: 4, group: 2, row: 4, col: 2, 
              melt: 842, boil: 1484, density: 1.54, electronConfig: '[Ar] 4s²', electronegativity: 1.00 },
            { number: 21, symbol: 'Sc', name: 'Scandio', mass: 44.96, category: 'transition-metal', period: 4, group: 3, row: 4, col: 3, 
              melt: 1541, boil: 2836, density: 2.99, electronConfig: '[Ar] 3d¹ 4s²', electronegativity: 1.36 },
            { number: 22, symbol: 'Ti', name: 'Titanio', mass: 47.87, category: 'transition-metal', period: 4, group: 4, row: 4, col: 4, 
              melt: 1668, boil: 3287, density: 4.506, electronConfig: '[Ar] 3d² 4s²', electronegativity: 1.54 },
            { number: 23, symbol: 'V', name: 'Vanadio', mass: 50.94, category: 'transition-metal', period: 4, group: 5, row: 4, col: 5, 
              melt: 1910, boil: 3407, density: 6.11, electronConfig: '[Ar] 3d³ 4s²', electronegativity: 1.63 },
            { number: 24, symbol: 'Cr', name: 'Cromo', mass: 51.996, category: 'transition-metal', period: 4, group: 6, row: 4, col: 6, 
              melt: 1907, boil: 2671, density: 7.15, electronConfig: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66 },
            { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.94, category: 'transition-metal', period: 4, group: 7, row: 4, col: 7, 
              melt: 1246, boil: 2061, density: 7.44, electronConfig: '[Ar] 3d⁵ 4s²', electronegativity: 1.55 },
            { number: 26, symbol: 'Fe', name: 'Ferro', mass: 55.85, category: 'transition-metal', period: 4, group: 8, row: 4, col: 8, 
              melt: 1538, boil: 2861, density: 7.874, electronConfig: '[Ar] 3d⁶ 4s²', electronegativity: 1.83 },
            { number: 27, symbol: 'Co', name: 'Cobalto', mass: 58.93, category: 'transition-metal', period: 4, group: 9, row: 4, col: 9, 
              melt: 1495, boil: 2927, density: 8.86, electronConfig: '[Ar] 3d⁷ 4s²', electronegativity: 1.88 },
            { number: 28, symbol: 'Ni', name: 'Nichel', mass: 58.69, category: 'transition-metal', period: 4, group: 10, row: 4, col: 10, 
              melt: 1455, boil: 2913, density: 8.912, electronConfig: '[Ar] 3d⁸ 4s²', electronegativity: 1.91 },
            { number: 29, symbol: 'Cu', name: 'Rame', mass: 63.55, category: 'transition-metal', period: 4, group: 11, row: 4, col: 11, 
              melt: 1084.62, boil: 2562, density: 8.933, electronConfig: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90 },
            { number: 30, symbol: 'Zn', name: 'Zinco', mass: 65.38, category: 'transition-metal', period: 4, group: 12, row: 4, col: 12, 
              melt: 419.53, boil: 907, density: 7.134, electronConfig: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65 },
            { number: 31, symbol: 'Ga', name: 'Gallio', mass: 69.72, category: 'post-transition-metal', period: 4, group: 13, row: 4, col: 13, 
              melt: 29.76, boil: 2204, density: 5.907, electronConfig: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81 },
            { number: 32, symbol: 'Ge', name: 'Germanio', mass: 72.63, category: 'metalloid', period: 4, group: 14, row: 4, col: 14, 
              melt: 938.25, boil: 2833, density: 5.323, electronConfig: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01 },
            { number: 33, symbol: 'As', name: 'Arsenico', mass: 74.92, category: 'metalloid', period: 4, group: 15, row: 4, col: 15, 
              melt: 817, boil: 614, density: 5.776, electronConfig: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18 },
            { number: 34, symbol: 'Se', name: 'Selenio', mass: 78.97, category: 'nonmetal', period: 4, group: 16, row: 4, col: 16, 
              melt: 221, boil: 685, density: 4.809, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55 },
            { number: 35, symbol: 'Br', name: 'Bromo', mass: 79.90, category: 'halogen', period: 4, group: 17, row: 4, col: 17, 
              melt: -7.2, boil: 58.8, density: 3.122, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96 },
            { number: 36, symbol: 'Kr', name: 'Kripton', mass: 83.80, category: 'noble-gas', period: 4, group: 18, row: 4, col: 18, 
              melt: -157.36, boil: -153.22, density: 3.733, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁶', electronegativity: 3.00 },

            // Continua con tutti i 118 elementi... (abbreviato per spazio)
            // Aggiungerò alcuni elementi chiave per completare la demo

            // Periodo 5 (alcuni elementi chiave)
            { number: 47, symbol: 'Ag', name: 'Argento', mass: 107.87, category: 'transition-metal', period: 5, group: 11, row: 5, col: 11, 
              melt: 961.78, boil: 2162, density: 10.501, electronConfig: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93 },
            { number: 79, symbol: 'Au', name: 'Oro', mass: 196.97, category: 'transition-metal', period: 6, group: 11, row: 6, col: 11, 
              melt: 1064.18, boil: 2856, density: 19.282, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54 },

            // Lantanidi (serie f, posizionati separatamente)
            { number: 57, symbol: 'La', name: 'Lantanio', mass: 138.91, category: 'lanthanide', period: 6, group: 3, row: 8, col: 3, 
              melt: 920, boil: 3464, density: 6.145, electronConfig: '[Xe] 5d¹ 6s²', electronegativity: 1.10 },
            { number: 58, symbol: 'Ce', name: 'Cerio', mass: 140.12, category: 'lanthanide', period: 6, group: 3, row: 8, col: 4, 
              melt: 798, boil: 3443, density: 6.77, electronConfig: '[Xe] 4f¹ 5d¹ 6s²', electronegativity: 1.12 },

            // Attinidi
            { number: 89, symbol: 'Ac', name: 'Attinio', mass: 227, category: 'actinide', period: 7, group: 3, row: 9, col: 3, 
              melt: 1051, boil: 3198, density: 10.07, electronConfig: '[Rn] 6d¹ 7s²', electronegativity: 1.10 },
            { number: 92, symbol: 'U', name: 'Uranio', mass: 238.03, category: 'actinide', period: 7, group: 3, row: 9, col: 6, 
              melt: 1135, boil: 4131, density: 18.95, electronConfig: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38 }
        ];
    }

    initializeDOMElements() {
        this.periodicTableEl = document.getElementById('periodicTable');
        this.searchInput = document.getElementById('searchInput');
        this.clearSearchBtn = document.getElementById('clearSearch');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.quizModeToggle = document.getElementById('quizMode');
        this.tooltip = document.getElementById('tooltip');
        this.tooltipContent = document.getElementById('tooltipContent');
        this.elementModal = new bootstrap.Modal(document.getElementById('elementModal'));
    }

    bindEvents() {
        // Search functionality
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        this.clearSearchBtn.addEventListener('click', () => {
            this.searchInput.value = '';
            this.clearHighlights();
        });

        // Filter functionality
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e.target.dataset.filter));
        });

        // Quiz mode toggle
        this.quizModeToggle.addEventListener('change', (e) => {
            this.quizMode = e.target.checked;
            this.toggleQuizMode();
        });

        // Global mouse move for tooltip positioning
        document.addEventListener('mousemove', (e) => this.positionTooltip(e));
    }

    renderPeriodicTable() {
        this.periodicTableEl.innerHTML = '';

        this.elements.forEach(element => {
            const elementDiv = this.createElement(element);
            this.periodicTableEl.appendChild(elementDiv);
        });
    }

    createElement(element) {
        const div = document.createElement('div');
        div.className = `element ${element.category}`;
        div.dataset.number = element.number;
        div.style.gridRow = element.row;
        div.style.gridColumn = element.col;

        div.innerHTML = `
            <div class="atomic-number">${element.number}</div>
            <div class="symbol">${element.symbol}</div>
            <div class="name">${element.name}</div>
        `;

        // Event listeners
        div.addEventListener('mouseenter', () => this.showTooltip(element));
        div.addEventListener('mouseleave', () => this.hideTooltip());
        div.addEventListener('click', () => this.showElementDetails(element));

        return div;
    }

    showTooltip(element) {
        const content = `
            <h6>${element.name} (${element.symbol})</h6>
            <div class="property">
                <span class="property-label">Numero atomico:</span>
                <span class="property-value">${element.number}</span>
            </div>
            <div class="property">
                <span class="property-label">Massa atomica:</span>
                <span class="property-value">${element.mass} u</span>
            </div>
            <div class="property">
                <span class="property-label">Categoria:</span>
                <span class="property-value">${this.getCategoryName(element.category)}</span>
            </div>
            <div class="property">
                <span class="property-label">Configurazione:</span>
                <span class="property-value">${element.electronConfig}</span>
            </div>
            ${element.electronegativity ? `
            <div class="property">
                <span class="property-label">Elettronegatività:</span>
                <span class="property-value">${element.electronegativity}</span>
            </div>
            ` : ''}
        `;

        this.tooltipContent.innerHTML = content;
        this.tooltip.classList.add('show');
    }

    hideTooltip() {
        this.tooltip.classList.remove('show');
    }

    positionTooltip(e) {
        if (this.tooltip.classList.contains('show')) {
            const tooltipRect = this.tooltip.getBoundingClientRect();
            let left = e.clientX + 15;
            let top = e.clientY + 15;

            // Prevent tooltip from going off screen
            if (left + tooltipRect.width > window.innerWidth) {
                left = e.clientX - tooltipRect.width - 15;
            }
            if (top + tooltipRect.height > window.innerHeight) {
                top = e.clientY - tooltipRect.height - 15;
            }

            this.tooltip.style.left = `${left}px`;
            this.tooltip.style.top = `${top}px`;
        }
    }

    showElementDetails(element) {
        const modal = document.getElementById('elementModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${element.name} (${element.symbol})`;

        const modalContent = `
            <div class="modal-element-header">
                <div class="modal-element-symbol ${element.category}">
                    ${element.symbol}
                </div>
                <div class="modal-element-info">
                    <h3>${element.name}</h3>
                    <div class="atomic-number">Numero atomico: ${element.number}</div>
                    <div class="category">${this.getCategoryName(element.category)}</div>
                    <div class="period-group">Periodo ${element.period}, Gruppo ${element.group}</div>
                </div>
            </div>

            <div class="properties-grid">
                <div class="property-card">
                    <h6>Massa Atomica</h6>
                    <div class="value">${element.mass}</div>
                    <div class="unit">u (uma)</div>
                </div>
                <div class="property-card">
                    <h6>Punto di Fusione</h6>
                    <div class="value">${element.melt}</div>
                    <div class="unit">°C</div>
                </div>
                <div class="property-card">
                    <h6>Punto di Ebollizione</h6>
                    <div class="value">${element.boil}</div>
                    <div class="unit">°C</div>
                </div>
                <div class="property-card">
                    <h6>Densità</h6>
                    <div class="value">${element.density}</div>
                    <div class="unit">g/cm³</div>
                </div>
                <div class="property-card">
                    <h6>Configurazione Elettronica</h6>
                    <div class="value">${element.electronConfig}</div>
                </div>
                ${element.electronegativity ? `
                <div class="property-card">
                    <h6>Elettronegatività</h6>
                    <div class="value">${element.electronegativity}</div>
                    <div class="unit">Scala Pauling</div>
                </div>
                ` : ''}
            </div>
        `;

        modalBody.innerHTML = modalContent;
        this.elementModal.show();

        // Quiz mode - reveal element
        if (this.quizMode) {
            this.revealedElements.add(element.number);
            const elementDiv = document.querySelector(`[data-number="${element.number}"]`);
            elementDiv.classList.add('revealed');
        }
    }

    handleSearch(query) {
        this.clearHighlights();
        
        if (!query.trim()) return;

        const matches = this.elements.filter(element => 
            element.name.toLowerCase().includes(query.toLowerCase()) ||
            element.symbol.toLowerCase().includes(query.toLowerCase()) ||
            element.number.toString() === query
        );

        matches.forEach(element => {
            const elementDiv = document.querySelector(`[data-number="${element.number}"]`);
            if (elementDiv) {
                elementDiv.classList.add('highlighted');
                elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    clearHighlights() {
        document.querySelectorAll('.element.highlighted').forEach(el => {
            el.classList.remove('highlighted');
        });
    }

    handleFilter(filter) {
        // Update active filter button
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');

        this.currentFilter = filter;

        // Show/hide elements based on filter
        document.querySelectorAll('.element').forEach(elementDiv => {
            const elementNumber = parseInt(elementDiv.dataset.number);
            const element = this.elements.find(el => el.number === elementNumber);

            if (filter === 'all' || this.matchesFilter(element, filter)) {
                elementDiv.classList.remove('hidden');
            } else {
                elementDiv.classList.add('hidden');
            }
        });
    }

    matchesFilter(element, filter) {
        switch (filter) {
            case 'metal':
                return ['alkali-metal', 'alkaline-earth-metal', 'transition-metal', 'post-transition-metal'].includes(element.category);
            case 'metalloid':
                return element.category === 'metalloid';
            case 'nonmetal':
                return ['nonmetal', 'halogen'].includes(element.category);
            case 'noble-gas':
                return element.category === 'noble-gas';
            default:
                return element.category === filter;
        }
    }

    toggleQuizMode() {
        const tableContainer = document.querySelector('.table-container');
        
        if (this.quizMode) {
            tableContainer.classList.add('quiz-mode');
            this.revealedElements.clear();
        } else {
            tableContainer.classList.remove('quiz-mode');
            document.querySelectorAll('.element.revealed').forEach(el => {
                el.classList.remove('revealed');
            });
        }
    }

    getCategoryName(category) {
        const categoryNames = {
            'alkali-metal': 'Metallo alcalino',
            'alkaline-earth-metal': 'Metallo alcalino-terroso',
            'transition-metal': 'Metallo di transizione',
            'post-transition-metal': 'Metallo post-transizione',
            'metalloid': 'Metalloide',
            'nonmetal': 'Non metallo',
            'halogen': 'Alogeno',
            'noble-gas': 'Gas nobile',
            'lanthanide': 'Lantanide',
            'actinide': 'Attinide'
        };
        return categoryNames[category] || category;
    }
}

// Inizializza l'applicazione
document.addEventListener('DOMContentLoaded', () => {
    new InteractivePeriodicTable();
});
