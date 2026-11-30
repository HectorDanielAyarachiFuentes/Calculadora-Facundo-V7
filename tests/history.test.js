import { jest } from '@jest/globals';

document.body.innerHTML = `
    <div id="sr-announcer"></div>
    <button id="history-toggle-btn" aria-expanded="false"></button>
    <aside id="history-panel" aria-hidden="true" tabindex="-1">
        <button id="clear-history-btn"></button>
        <ul id="history-list"></ul>
    </aside>
`;

const { HistoryManager, HistoryPanel } = await import('../js/calculadora/history.js');
const { soundManager } = await import('../js/calculadora/sound-manager.js');

describe('HistoryManager and HistoryPanel robustness', () => {
    beforeEach(() => {
        localStorage.clear();
        HistoryManager.history = [];
        HistoryPanel.renderHistory();
        window.HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    });

    test('soundManager.playSound handles non-promise play() return safely', () => {
        window.HTMLMediaElement.prototype.play = jest.fn().mockReturnValue(undefined);
        soundManager.setMuted(false);
        expect(() => soundManager.playSound('success')).not.toThrow();
    });

    test('loadHistory recovers gracefully from corrupted JSON in localStorage', () => {
        localStorage.setItem('calculatorHistory', '{not-valid-json');
        HistoryManager.loadHistory();
        expect(HistoryManager.getHistory()).toEqual([]);
    });

    test('renderHistory escapes HTML in stored entries to prevent XSS', async () => {
        await HistoryManager.add({
            input: '<img src=x onerror=alert(1)>',
            result: '<b>42</b>'
        });

        const list = document.getElementById('history-list');
        expect(list.querySelector('img')).toBeNull();
        expect(list.querySelector('b')).toBeNull();
        expect(list.querySelector('.history-panel__input').textContent).toBe('<img src=x onerror=alert(1)>');
        expect(list.querySelector('.history-panel__result').textContent).toBe('= <b>42</b>');
    });

    test('open focuses the first keyboard-focusable history item', () => {
        HistoryManager.history = [{ input: '2+2', result: '4' }];
        HistoryPanel.renderHistory();

        HistoryPanel.open();
        const firstFocusable = document.querySelector('.history-panel__content');
        expect(document.activeElement).toBe(firstFocusable);
    });
});
