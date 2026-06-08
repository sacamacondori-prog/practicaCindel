class BaseCalculator {
    constructor() {
        this.initializeElements();
        this.attachEvents();
    }

    initializeElements() {
        this.inputValue = document.getElementById('inputValue');
        this.fromBase = document.getElementById('fromBase');
        this.toBase = document.getElementById('toBase');
        this.convertBtn = document.getElementById('convertBtn');
        this.resultValue = document.getElementById('resultValue');
        this.errorMessage = document.getElementById('errorMessage');
    }

    attachEvents() {
        if (this.convertBtn) {
            this.convertBtn.addEventListener('click', () => this.convert());
        }
        
        if (this.inputValue) {
            this.inputValue.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.convert();
            });
        }
    }

    showError(message) {
        if (this.errorMessage) {
            this.errorMessage.textContent = message;
            this.errorMessage.classList.add('show');
            if (this.resultValue) this.resultValue.textContent = '-';
            
            setTimeout(() => {
                this.errorMessage.classList.remove('show');
            }, 3000);
        }
    }

    isValidForBase(value, base) {
        const validChars = {
            2: /^[01]+$/,
            8: /^[0-7]+$/,
            10: /^\d+$/,
            16: /^[0-9A-Fa-f]+$/
        };
        
        const regex = validChars[base];
        if (!regex) return false;
        return regex.test(value);
    }

    convert() {
        if (this.errorMessage) {
            this.errorMessage.classList.remove('show');
        }
        
        if (!this.inputValue) return;
        
        const value = this.inputValue.value.trim();
        const fromBaseNum = parseInt(this.fromBase?.value || 10);
        const toBaseNum = parseInt(this.toBase?.value || 16);
        
        if (value === '') {
            this.showError('Por favor, ingrese un valor para convertir');
            return;
        }
        
        let baseName = '';
        switch(fromBaseNum) {
            case 2: baseName = 'binario'; break;
            case 8: baseName = 'octal'; break;
            case 10: baseName = 'decimal'; break;
            case 16: baseName = 'hexadecimal'; break;
        }
        
        if (!this.isValidForBase(value, fromBaseNum)) {
            this.showError(`El valor ingresado no es válido para ${baseName}`);
            return;
        }
        
        try {
            let decimalValue;
            if (fromBaseNum === 10) {
                decimalValue = parseInt(value, 10);
            } else if (fromBaseNum === 16) {
                decimalValue = parseInt(value, 16);
            } else {
                decimalValue = parseInt(value, fromBaseNum);
            }
            
            if (isNaN(decimalValue)) {
                this.showError('Error en la conversión. Verifique el valor ingresado');
                return;
            }
            
            let result;
            if (toBaseNum === 10) {
                result = decimalValue.toString();
            } else if (toBaseNum === 16) {
                result = decimalValue.toString(16).toUpperCase();
            } else {
                result = decimalValue.toString(toBaseNum);
            }
            
            if (this.resultValue) {
                this.resultValue.textContent = result;
            }
            
        } catch (error) {
            this.showError('Error en la conversión. Intente nuevamente');
            console.error(error);
        }
    }
}

// Inicializar la calculadora cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new BaseCalculator();
});