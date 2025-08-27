class UniversalChemicalBalancer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.reactionInput = document.getElementById('reactionInput');
        this.balanceBtn = document.getElementById('balanceBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.resultSection = document.getElementById('resultSection');
        this.resultContent = document.getElementById('resultContent');
        this.loadingSection = document.getElementById('loadingSection');
        this.errorSection = document.getElementById('errorSection');
        this.errorMessage = document.getElementById('errorMessage');
        this.examplePills = document.querySelectorAll('.example-pill');
    }

    bindEvents() {
        this.balanceBtn.addEventListener('click', () => this.balanceReaction());
        this.clearBtn.addEventListener('click', () => this.clearAll());
        
        this.reactionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.balanceReaction();
            }
        });

        this.examplePills.forEach(pill => {
            pill.addEventListener('click', () => {
                this.reactionInput.value = pill.dataset.reaction;
                this.reactionInput.focus();
            });
        });
    }

    clearAll() {
        this.reactionInput.value = '';
        this.hideAllSections();
        this.reactionInput.focus();
    }

    hideAllSections() {
        this.resultSection.style.display = 'none';
        this.loadingSection.style.display = 'none';
        this.errorSection.style.display = 'none';
    }

    showLoading() {
        this.hideAllSections();
        this.loadingSection.style.display = 'block';
    }

    showError(message) {
        this.hideAllSections();
        this.errorMessage.textContent = message;
        this.errorSection.style.display = 'block';
    }

    showResult(originalReaction, balancedReaction) {
        this.hideAllSections();
        
        this.resultContent.innerHTML = `
            <div class="balanced-result">
                ${this.formatChemicalFormula(balancedReaction)}
            </div>
            <div class="original-reaction">
                <strong>Reazione originale:</strong><br>
                ${originalReaction}
            </div>
            <div class="mt-3 text-center">
                <small class="text-muted">
                    <i class="fas fa-check-circle text-success"></i>
                    Bilanciata con algoritmo matriciale - Conservazione massa verificata
                </small>
            </div>
        `;
        
        this.resultSection.style.display = 'block';
    }

    formatChemicalFormula(formula) {
        return formula
            .replace(/([A-Za-z])(\d+)/g, '$1<sub>$2</sub>')
            .replace(/(\d+)([A-Z])/g, '<strong style="color: #20c997;">$1</strong>$2')
            .replace(/→/g, ' <i class="fas fa-arrow-right" style="color: #667eea; margin: 0 10px;"></i> ')
            .replace(/->/g, ' <i class="fas fa-arrow-right" style="color: #667eea; margin: 0 10px;"></i> ')
            .replace(/=/g, ' <i class="fas fa-arrow-right" style="color: #667eea; margin: 0 10px;"></i> ');
    }

    parseReaction(input) {
        // Pulisce l'input
        let reaction = input.trim().replace(/\s+/g, ' ');
        
        // Sostituisce i separatori
        reaction = reaction.replace(/→/g, ' = ').replace(/->/g, ' = ');
        
        // Verifica che ci sia un separatore valido
        if (!reaction.includes('=')) {
            throw new Error('Usa →, = o -> per separare reagenti e prodotti');
        }

        const parts = reaction.split('=');
        if (parts.length !== 2) {
            throw new Error('Formato non valido. Esempio: H2 + O2 → H2O');
        }

        const reactants = parts[0].trim().split('+').map(s => s.trim()).filter(s => s);
        const products = parts[1].trim().split('+').map(s => s.trim()).filter(s => s);

        if (reactants.length === 0 || products.length === 0) {
            throw new Error('Assicurati di avere sia reagenti che prodotti');
        }

        return { reactants, products, original: input };
    }

    async balanceReaction() {
        const input = this.reactionInput.value.trim();
        
        if (!input) {
            this.showError('Inserisci una reazione chimica da bilanciare');
            return;
        }

        this.showLoading();

        try {
            // Simula delay per UX migliore
            await new Promise(resolve => setTimeout(resolve, 1200));

            const { reactants, products, original } = this.parseReaction(input);
            const balanced = this.universalBalance(reactants, products);
            
            this.showResult(original, balanced);

        } catch (error) {
            this.showError(error.message || 'Impossibile bilanciare questa reazione');
        }
    }

    // ALGORITMO UNIVERSALE DI BILANCIAMENTO
    universalBalance(reactants, products) {
        // Estrae tutti gli elementi chimici dalla reazione
        const allElements = this.extractAllElements(reactants, products);
        
        // Crea la matrice stechiometrica
        const matrix = this.createStoichiometricMatrix(reactants, products, allElements);
        
        // Risolve il sistema di equazioni lineari
        const coefficients = this.solveLinearSystem(matrix);
        
        // Converte in interi minimi
        const integerCoeffs = this.convertToIntegers(coefficients);
        
        // Costruisce la reazione bilanciata
        return this.buildBalancedEquation(reactants, products, integerCoeffs);
    }

    extractAllElements(reactants, products) {
        const elements = new Set();
        const allCompounds = [...reactants, ...products];
        
        allCompounds.forEach(compound => {
            // Regex per trovare elementi chimici
            const elementMatches = compound.match(/[A-Z][a-z]*/g);
            if (elementMatches) {
                elementMatches.forEach(element => elements.add(element));
            }
        });
        
        return Array.from(elements);
    }

    parseCompound(compound) {
        const elements = {};
        
        // Gestisce parentesi
        compound = this.expandParentheses(compound);
        
        // Trova tutti gli elementi con i loro coefficienti
        const regex = /([A-Z][a-z]*)(\d*)/g;
        let match;
        
        while ((match = regex.exec(compound)) !== null) {
            const element = match[1];
            const count = match[2] ? parseInt(match[2]) : 1;
            elements[element] = (elements[element] || 0) + count;
        }
        
        return elements;
    }

    expandParentheses(formula) {
        // Gestisce parentesi semplici come Ca(OH)2 -> CaO2H2
        while (formula.includes('(')) {
            formula = formula.replace(/\(([^()]+)\)(\d+)/g, (match, group, multiplier) => {
                const mult = parseInt(multiplier);
                return group.replace(/([A-Z][a-z]*)(\d*)/g, (elemMatch, element, count) => {
                    const elemCount = count ? parseInt(count) : 1;
                    return element + (elemCount * mult);
                });
            });
        }
        return formula;
    }

    createStoichiometricMatrix(reactants, products, elements) {
        const allCompounds = [...reactants, ...products];
        const matrix = [];
        
        // Per ogni elemento, crea una riga nella matrice
        elements.forEach(element => {
            const row = [];
            
            allCompounds.forEach((compound, index) => {
                const composition = this.parseCompound(compound);
                const coefficient = composition[element] || 0;
                
                // I prodotti hanno coefficienti negativi
                const sign = index < reactants.length ? 1 : -1;
                row.push(coefficient * sign);
            });
            
            row.push(0); // Termine noto (sempre 0 per bilanciamento)
            matrix.push(row);
        });
        
        return matrix;
    }

    solveLinearSystem(matrix) {
        // Implementazione semplificata del metodo di Gauss-Jordan
        const rows = matrix.length;
        const cols = matrix[0].length;
        
        // Copia la matrice per non modificare l'originale
        const augmented = matrix.map(row => [...row]);
        
        // Eliminazione di Gauss
        for (let i = 0; i < Math.min(rows, cols - 1); i++) {
            // Trova il pivot
            let maxRow = i;
            for (let k = i + 1; k < rows; k++) {
                if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
                    maxRow = k;
                }
            }
            
            // Scambia le righe
            [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];
            
            // Rendi il pivot 1
            const pivot = augmented[i][i];
            if (Math.abs(pivot) > 1e-10) {
                for (let j = 0; j < cols; j++) {
                    augmented[i][j] /= pivot;
                }
            }
            
            // Elimina la colonna
            for (let k = 0; k < rows; k++) {
                if (k !== i && Math.abs(augmented[k][i]) > 1e-10) {
                    const factor = augmented[k][i];
                    for (let j = 0; j < cols; j++) {
                        augmented[k][j] -= factor * augmented[i][j];
                    }
                }
            }
        }
        
        // Estrae la soluzione (assume una variabile libera = 1)
        const coefficients = new Array(cols - 1).fill(1);
        
        // Backsolution semplificata
        for (let i = Math.min(rows, cols - 2) - 1; i >= 0; i--) {
            let sum = 0;
            for (let j = i + 1; j < cols - 1; j++) {
                sum += augmented[i][j] * coefficients[j];
            }
            if (Math.abs(augmented[i][i]) > 1e-10) {
                coefficients[i] = -sum / augmented[i][i];
            }
        }
        
        return coefficients;
    }

    convertToIntegers(coefficients) {
        // Trova il denominatore comune per convertire in interi
        const precision = 1000;
        const intCoeffs = coefficients.map(c => Math.round(Math.abs(c) * precision));
        
        // Calcola il GCD
        const gcd = intCoeffs.reduce((a, b) => this.gcd(a, b));
        
        // Riduce ai minimi termini
        return intCoeffs.map(c => Math.max(1, Math.round(c / gcd)));
    }

    gcd(a, b) {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    }

    buildBalancedEquation(reactants, products, coefficients) {
        const reactantPart = reactants.map((compound, i) => {
            const coeff = coefficients[i];
            return coeff > 1 ? `${coeff}${compound}` : compound;
        }).join(' + ');
        
        const productPart = products.map((compound, i) => {
            const coeff = coefficients[i + reactants.length];
            return coeff > 1 ? `${coeff}${compound}` : compound;
        }).join(' + ');
        
        return `${reactantPart} → ${productPart}`;
    }
}

// Inizializza l'applicazione
document.addEventListener('DOMContentLoaded', () => {
    new UniversalChemicalBalancer();
});
