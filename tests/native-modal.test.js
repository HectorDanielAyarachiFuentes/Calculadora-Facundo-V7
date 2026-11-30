import { NativeModal } from '../js/modal/native-ui.js';

describe('NativeModal accessibility and lifecycle', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <button id="open-modal-btn">Abrir</button>
            <div class="modal fade" id="testModal" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <button type="button" class="btn-close" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                        <div class="modal-body">
                            <div class="settings-tab-pane active">
                                <input id="first-input" type="text" />
                            </div>
                            <div class="settings-tab-pane">
                                <button id="hidden-tab-btn">Oculto</button>
                            </div>
                            <button id="last-btn">Final</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    test('show opens modal with ARIA attributes and hide restores trigger focus', () => {
        const trigger = document.getElementById('open-modal-btn');
        trigger.focus();

        const modalEl = document.getElementById('testModal');
        const modal = new NativeModal(modalEl);

        modal.show();
        expect(modal.isOpen).toBe(true);
        expect(modalEl.getAttribute('aria-modal')).toBe('true');
        expect(modalEl.hasAttribute('aria-hidden')).toBe(false);

        modal.hide();
        expect(modal.isOpen).toBe(false);
        expect(modalEl.getAttribute('aria-hidden')).toBe('true');
        expect(document.activeElement).toBe(trigger);
    });

    test('traps Tab and Shift+Tab inside visible focusable elements and closes on Escape', () => {
        const trigger = document.getElementById('open-modal-btn');
        trigger.focus();

        const modalEl = document.getElementById('testModal');
        const modal = new NativeModal(modalEl);
        modal.show();

        const closeBtn = modalEl.querySelector('.btn-close');
        const lastBtn = document.getElementById('last-btn');

        lastBtn.focus();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
        expect(document.activeElement).toBe(closeBtn);

        closeBtn.focus();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }));
        expect(document.activeElement).toBe(lastBtn);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        expect(modal.isOpen).toBe(false);
        expect(document.activeElement).toBe(trigger);
    });
});
