// =======================================================
// --- operations/modules/modulo.js ---
// Implementa la operación de módulo (resto de la división).
// =======================================================
"use strict";

import { VisualOperation } from '../utils/VisualOperation.js';
import { renderOutputCard } from '../utils/dom-helpers.js';

export class ModuloOperation extends VisualOperation {
    constructor(numerosAR, salida) {
        super(numerosAR, salida);
        this.operando1 = BigInt(this.numerosAR[0][0]);
        this.operando2 = BigInt(this.numerosAR[1][0]);
    }

    _calculateResult() {
        if (this.operando2 === 0n) {
            this.resultado.display = "Error";
            this.resultado.raw = "Error";
            return;
        }
        this.resultado.raw = (this.operando1 % this.operando2).toString();
        this.resultado.display = this.resultado.raw;
    }

    _getGridDimensions() {
        return { width: 10, height: 5 };
    }

    async _drawStaticElements() {
        // La tarjeta compacta se renderiza en _drawResult
    }

    _drawResult() {
        const op1Str = this.operando1.toString();
        const op2Str = this.operando2.toString();
        const quotientStr = this.operando2 !== 0n ? (this.operando1 / this.operando2).toString() : '0';
        renderOutputCard(this.salida, {
            badge: 'Módulo (Resto)',
            leftExpr: `${op1Str} % ${op2Str}`,
            resultText: this.resultado.display,
            hint: this.operando2 !== 0n ? `${op1Str} = ${op2Str} × ${quotientStr} + ${this.resultado.display}` : undefined
        });
    }

    _getOperatorSign() { return '%'; }
    async _animateSteps() { /* Sin pasos intermedios */ }
}
