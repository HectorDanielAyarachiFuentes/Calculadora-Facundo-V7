import { jest } from '@jest/globals';

document.body.innerHTML = `
    <div id="contenedor"></div>
    <div id="display">0</div>
    <div id="cuerpoteclado">
        <div id="teclado"></div>
        <div id="salida" style="padding: 10px;"></div>
        <div id="divvolver">
            <button id="botexp"></button>
            <button id="botnor"></button>
        </div>
    </div>
`;

document.documentElement.style.setProperty('--animation-speed-multiplier', '0');

const salida = document.getElementById('salida');
salida.getBoundingClientRect = () => ({
    width: 600,
    height: 400,
    top: 0,
    left: 0,
    right: 600,
    bottom: 400
});

const {
    SumaOperation,
    RestaOperation,
    MultiplicationOperation,
    DivisionOperation,
    ModuloOperation,
    PotenciaOperation,
    SquareRootOperation,
    getMultiplicationPartialSumOperands,
    desFacPri,
    logaritmo,
    logaritmoLog,
    seno,
    coseno,
    parsearNumeros
} = await import('../js/operations/index.js');
const { ErrorHandlerCentralized } = await import('../js/calculadora/error-handler-centralized.js');
const { esperar } = await import('../js/operations/utils/dom-helpers.js');

describe('Mathematical operations and helpers', () => {
    beforeEach(() => {
        salida.innerHTML = '';
        document.documentElement.style.setProperty('--animation-speed-multiplier', '0');
    });

    test('esperar respects 0 animation speed multiplier (instant mode)', async () => {
        const setTimeoutSpy = jest.spyOn(globalThis, 'setTimeout');
        await esperar(1500);
        expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 0);
        setTimeoutSpy.mockRestore();
    });

    test('SumaOperation calculates integer and decimal sums and renders result cells', async () => {
        const sumInt = new SumaOperation(parsearNumeros('99+1', '+'), salida);
        await sumInt.execute();
        expect(sumInt.resultado.display).toBe('100');
        expect(salida.querySelectorAll('.output-grid__cell--cociente').length).toBeGreaterThan(0);

        const sumDec = new SumaOperation(parsearNumeros('12,5+3,75', '+'), salida);
        await sumDec.execute();
        expect(sumDec.resultado.display).toBe('16,25');
    });

    test('RestaOperation calculates borrows and handles negative differences', async () => {
        const subBorrow = new RestaOperation(parsearNumeros('1000-1', '-'), salida);
        await subBorrow.execute();
        expect(subBorrow.resultado.esNegativo).toBe(false);
        expect(subBorrow.resultado.display).toBe('999');

        const subNeg = new RestaOperation(parsearNumeros('5-12', '-'), salida);
        await subNeg.execute();
        expect(subNeg.resultado.esNegativo).toBe(true);
        expect(subNeg.resultado.display).toBe('7');
    });

    test('MultiplicationOperation calculates partial products and decimals', async () => {
        const mul = new MultiplicationOperation(parsearNumeros('25x12', 'x'), salida);
        await mul.execute();
        expect(mul.resultado.display).toBe('300');

        const mulDec = new MultiplicationOperation(parsearNumeros('1,5x0,4', 'x'), salida);
        await mulDec.execute();
        expect(mulDec.resultado.display).toBe('0,60');

        const partialOperands = getMultiplicationPartialSumOperands(parsearNumeros('13970x327', 'x'));
        expect(partialOperands.length).toBe(3);
        const partialSum = new SumaOperation(partialOperands, salida);
        await partialSum.execute();
        expect(partialSum.resultado.display).toBe('4568190');
        expect(salida.querySelectorAll('.output-grid__cell--resto').length).toBeGreaterThan(0);
    });

    test('DivisionOperation calculates normal and short division accurately', async () => {
        const divNormal = new DivisionOperation(parsearNumeros('1/4', '/'), salida, false);
        await divNormal.execute();
        expect(divNormal.resultado.display).toBe('0.25');

        const divExactDecimal = new DivisionOperation(parsearNumeros('65/2', '/'), salida, false);
        await divExactDecimal.execute();
        expect(divExactDecimal.resultado.display).toBe('32.5');
        const broughtDown = Array.from(salida.querySelectorAll('.output-grid__cell--bajado')).map(el => el.textContent);
        expect(broughtDown).toEqual(['5', '0']);

        const divShort = new DivisionOperation(parsearNumeros('100/4', '/'), salida, true);
        await divShort.execute();
        expect(divShort.resultado.display).toBe('25');

        const divSmaller = new DivisionOperation(parsearNumeros('365/6659', '/'), salida, false, { instant: true });
        await divSmaller.execute();
        expect(divSmaller.resultado.display).toBe('0.05');
        expect(salida.querySelectorAll('.output-grid__cell--dividendo').length).toBeGreaterThan(0);
        expect(salida.querySelectorAll('.output-grid__cell--divisor').length).toBeGreaterThan(0);
        expect(salida.querySelectorAll('.output-grid__cell--cociente').length).toBeGreaterThan(0);
    });

    test('ModuloOperation and PotenciaOperation calculate expected results', async () => {
        const mod = new ModuloOperation(parsearNumeros('17%5', '%'), salida);
        await mod.execute();
        expect(mod.resultado.display).toBe('2');

        const pow = new PotenciaOperation(parsearNumeros('2^5', '^'), salida);
        await pow.execute();
        expect(pow.resultado.display).toBe('32');

        const powZero = new PotenciaOperation(parsearNumeros('9^0', '^'), salida);
        await powZero.execute();
        expect(powZero.resultado.display).toBe('1');
    });

    test('SquareRootOperation and desFacPri produce expected educational outputs', async () => {
        const sqrt = new SquareRootOperation([['144', 0]], salida);
        await sqrt.execute();
        expect(sqrt.resultado.display).toBe('12,00');

        const sqrt2 = new SquareRootOperation([['2', 0]], salida);
        await sqrt2.execute();
        expect(sqrt2.resultado.display).toBe('1,414');

        await desFacPri('120');
        expect(salida.textContent).toContain('2^3 × 3 × 5');
    });

    test('scientific unary operations calculate ln, log, sin and cos', async () => {
        expect(await logaritmo('1')).toBe(true);
        expect(salida.textContent).toContain('ln(1) = 0');

        expect(await logaritmoLog('100')).toBe(true);
        expect(salida.textContent).toContain('log(100) = 2');

        expect(await seno('90')).toBe(true);
        expect(salida.textContent).toContain('sin(90°) = 1');

        expect(await coseno('180')).toBe(true);
        expect(salida.textContent).toContain('cos(180°) = -1');
    });

    test('ErrorHandlerCentralized renders customMessage safely and distinguishes sqrt errors', () => {
        const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        const handler = new ErrorHandlerCentralized(salida);

        expect(handler.validarRaizCuadrada('-9')).toBe(false);
        expect(salida.textContent).toContain('negativo');

        expect(handler.validarRaizCuadrada('4,5')).toBe(false);
        expect(salida.textContent).toContain('enteros');

        expect(handler.validarRaizCuadrada('0')).toBe(false);
        expect(salida.textContent).toContain('cero');

        handler.mostrarError('invalidOperation', { customMessage: '<script>alert(1)</script>' });
        expect(salida.querySelector('script')).toBeNull();
        expect(salida.querySelector('.error').textContent).toBe('<script>alert(1)</script>');

        errorSpy.mockRestore();
    });
});
