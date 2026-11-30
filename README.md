# La Calculadora de Facundo (V7)

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/HectorDanielAyarachiFuentes/Calculadora-Facundo-V7)

¡Bienvenido a **La Calculadora de Facundo V7**! Mucho más que una simple calculadora, es una herramienta educativa diseñada para desmitificar las matemáticas. Su principal característica es que no solo te da el resultado, sino que te **muestra visualmente y paso a paso** cómo se llega a él. Ideal para estudiantes, profesores y cualquier persona curiosa por entender el "porqué" detrás de las operaciones.

Este proyecto nació con la idea de hacer las matemáticas más accesibles e interactivas, transformando los cálculos abstractos en animaciones claras y fáciles de seguir.

## ✨ Galería de Funcionalidades

| Historial y Diseño Responsivo | Operaciones Detalladas | Funciones Avanzadas |
| :---: | :---: | :---: |
| ![Historial de operaciones](Img/Historial%20de%20operaciones.jpeg) | ![Suma con llevadas](Img/Suma%20proceso.jpeg) | ![Factores Primos](Img/Agrupar%20factores%20primos.jpeg) |
| **Historial Interactivo** | **Suma con Llevadas Visuales** | **Descomposición en Factores Primos** |
| <img src="Img/Vision%20movil%20responsiva.jpeg" alt="Diseño móvil" width="250"> | ![Resta con llevadas](Img/Resta%20resuleta.jpeg) | ![Raíz Cuadrada](Img/Raiz%20cuadrada%20con%20numeros%20exactos%20solamente%2C%20por%20ahora...jpeg) |
| **Totalmente Responsivo** | **Resta con Préstamos Animados** | **Raíz Cuadrada Paso a Paso** |
| ![Pantalla de inicio](Img/Inicio%20de%20calculadora.jpeg) | ![División paso a paso](Img/Division.jpeg) | ![Resultado final](Img/Suma%20fin%20y%20resultado%20interactivo.jpeg) |
| **Interfaz Limpia y Clara** | **División Larga Paso a Paso** | **Resultado Final Interactivo** |
| ![Modo Oscuro](Img/Vistageneral.jpeg) | ![Lector de Números](Img/lectordenumeros.jpeg) | ![Calculadora de Área y Perímetro](Img/calculadoradeareayperimetro.jpeg) |
| **Modo Oscuro** | **Lector de Números** | **Cálculo de Área y Perímetro** |

## 🚀 Funcionalidades Principales

-   **Visualización Paso a Paso:** Cada suma, resta, multiplicación o división se desglosa en el método tradicional enseñado en la escuela, con animaciones para las llevadas, los préstamos y los productos parciales.
-   **Operaciones Aritméticas y Científicas:**
    -   Suma animada, resta con préstamos, multiplicación con productos parciales y división (normal y extendida).
    -   Potencias (`xʸ`), módulo (`%`), raíz cuadrada paso a paso y descomposición en **factores primos**.
    -   Logaritmos (`log`, `ln`) y trigonometría en grados (`sin`, `cos`) asignables a la tecla rápida.
-   **Herramientas Educativas y Conversores:**
    -   **Lector de Números Avanzado:** Lectura en voz alta con control de velocidad, desglose fonético en sílabas (reglas RAE), representación gráfica SVG y análisis matemático.
    -   **Geometría:** Calculadora de área y perímetro.
    -   **Conversor de Unidades:** Longitud, masa, temperatura, tiempo, almacenamiento digital y velocidad.
-   **Interfaz, Accesibilidad y PWA:**
    -   **Modo Oscuro y Temas en Vivo:** Múltiples paletas configurables y modo aleatorio.
    -   **Configuración Avanzada:** Velocidad de animación (lenta, normal, rápida o instantánea), sonidos, vibración háptica, efecto glitch y botones flotantes arrastrables.
    -   **Soporte Offline (PWA):** Instalable con `manifest.json` y `service-worker.js`.
-   **Historial de Operaciones:** Guarda operaciones en `localStorage`, permite escucharlas en voz alta y re-ejecutarlas al instante.

## 🛠️ Estructura y Arquitectura del Proyecto

El proyecto está organizado en módulos ES nativos (`Vanilla JS`) y estilos compilados con `SCSS`, sin dependencias pesadas de frontend:

-   `js/operations/` — **Módulo de Operaciones Matemáticas**
    -   [`js/operations/index.js`](js/operations/index.js): Exportador central y fábrica de operaciones visuales (`executeVisualOperation`).
    -   `js/operations/modules/`: Implementaciones individuales (`addition.js`, `subtraction.js`, `multiplication.js`, `division.js`, `potencia.js`, `modulo.js`, `square-root.js`, `prime-factors.js`, `prime-factors.worker.js`, `logaritmo.js`, `logaritmolog.js`, `seno.js`, `coseno.js`).
    -   `js/operations/utils/`: Clase base [`VisualOperation.js`](js/operations/utils/VisualOperation.js), [`common-operations.js`](js/operations/utils/common-operations.js), [`dom-helpers.js`](js/operations/utils/dom-helpers.js), [`layout-calculator.js`](js/operations/utils/layout-calculator.js) y [`parsers.js`](js/operations/utils/parsers.js).
-   `js/calculadora/` — **Núcleo de la Aplicación**
    -   [`main.js`](js/calculadora/main.js), [`app.js`](js/calculadora/app.js), [`calculator-engine.js`](js/calculadora/calculator-engine.js), [`event-handler.js`](js/calculadora/event-handler.js), [`ui-manager.js`](js/calculadora/ui-manager.js), [`history.js`](js/calculadora/history.js), [`settings.js`](js/calculadora/settings.js), [`sound-manager.js`](js/calculadora/sound-manager.js), [`theme-switcher.js`](js/calculadora/theme-switcher.js), [`draggable-buttons.js`](js/calculadora/draggable-buttons.js), [`error-handler-centralized.js`](js/calculadora/error-handler-centralized.js), [`config.js`](js/calculadora/config.js) y [`dom-elements.js`](js/calculadora/dom-elements.js).
-   `js/modal/` — **Componentes de UI Nativa y Herramientas**
    -   [`native-ui.js`](js/modal/native-ui.js) (`NativeModal`, `NativeCollapse`, `DialogService`), [`bostraplectornumeros.js`](js/modal/bostraplectornumeros.js), [`geometry.js`](js/modal/geometry.js) y [`unit-converter.js`](js/modal/unit-converter.js).
-   `scss/` — Estilos modulares compilados en [`scss/style.css`](scss/style.css).
-   `tests/` — Suite de pruebas unitarias con Jest y `jsdom`.

## 🧪 Desarrollo y Pruebas

```bash
npm test       # Ejecuta la suite de pruebas en Jest
npm run lint   # Verifica reglas de ESLint en todo el proyecto
npm run build:css  # Compila scss/style.scss a scss/style.css
```

## 💬 ¿Tienes Dudas? ¡Pregunta a la Comunidad!

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/HectorDanielAyarachiFuentes/Calculadora-Facundo-V7)

Este proyecto utiliza **DeepWiki** para crear una base de conocimiento colaborativa. Si tienes alguna pregunta sobre el código, una funcionalidad, una idea para mejorar o quieres saber cómo contribuir, ¡haz clic en el badge!
