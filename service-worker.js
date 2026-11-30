const CACHE_NAME = 'calculadora-facundo-v7-15';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './Img/icon.svg',
    './scss/style.css',
    './js/calculadora/app.js',
    './js/calculadora/calculator-engine.js',
    './js/calculadora/config.js',
    './js/calculadora/dom-elements.js',
    './js/calculadora/draggable-buttons.js',
    './js/calculadora/error-handler-centralized.js',
    './js/calculadora/event-handler.js',
    './js/calculadora/history.js',
    './js/calculadora/main.js',
    './js/calculadora/settings.js',
    './js/calculadora/sound-manager.js',
    './js/calculadora/theme-switcher.js',
    './js/calculadora/ui-manager.js',
    './js/modal/bostraplectornumeros.js',
    './js/modal/geometry.js',
    './js/modal/native-ui.js',
    './js/modal/unit-converter.js',
    './js/operations/index.js',
    './js/operations/modules/addition.js',
    './js/operations/modules/coseno.js',
    './js/operations/modules/division.js',
    './js/operations/modules/logaritmo.js',
    './js/operations/modules/logaritmolog.js',
    './js/operations/modules/modulo.js',
    './js/operations/modules/multiplication.js',
    './js/operations/modules/potencia.js',
    './js/operations/modules/prime-factors.js',
    './js/operations/modules/prime-factors.worker.js',
    './js/operations/modules/seno.js',
    './js/operations/modules/square-root.js',
    './js/operations/modules/subtraction.js',
    './js/operations/utils/VisualOperation.js',
    './js/operations/utils/common-operations.js',
    './js/operations/utils/dom-helpers.js',
    './js/operations/utils/layout-calculator.js',
    './js/operations/utils/parsers.js',
    './sounds/clear.wav',
    './sounds/click.wav',
    './sounds/error.wav',
    './sounds/success.wav'
];

const OPTIONAL_EXTERNAL_ASSETS = [
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(async (cache) => {
                await cache.addAll(ASSETS_TO_CACHE);
                await Promise.allSettled(
                    OPTIONAL_EXTERNAL_ASSETS.map((url) => cache.add(url))
                );
            })
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});
