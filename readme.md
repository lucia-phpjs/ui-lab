# Diseño UI Lab — Banco Interactivo de UX/UI en CSS puro

**Diseño UI Lab** es una galería interactiva y herramienta de referencia pensada para desarrolladores y diseñadores web. Permite previsualizar en vivo **paletas de colores con variables `:root`**, combinaciones tipográficas, animaciones `@keyframes`, efectos `:hover` y fondos ambientales, extrayendo automáticamente el código HTML y CSS listo para copiar.

## Demo en vivo
Podés probar la aplicación directamente acá:  
**[https://lucia-phpjs.github.io/ui-lab/](https://lucia-phpjs.github.io/diseño-ui-lab/)**

## Qué incluye
* **Paletas Olimpo (`:root`):** 27 sistemas de color y tipografías de Google Fonts con identidad visual propia.
* **Paletas Zodíaco (`:root`):** 12 temas interactivos construidos con pestañas en CSS puro (`input[type="radio"]` + `:has()`).
* **Keyframes & Animaciones:** 14 animaciones CSS con botón para reproducir en vivo y visor de su `@keyframes`.
* **Hover Gallery:** 54 efectos `:hover` organizados en 9 categorías (direccionales, movimiento, color, escala, íconos y texto).
* **Fondos & Partículas:** 6 efectos ambientales en CSS puro (nieve, brasas de fuego, polvo mágico, ondas con gradiente, aurora y grilla animada).
* **Inspector de código integrado:** Lectura dinámica de reglas CSS con `document.styleSheets` y copia al portapapeles.

## Tecnologías utilizadas
* HTML5 semántico
* CSS3 moderno (`:root`, Flexbox, Grid, `:has()`, `::before`/`::after`, `@keyframes`, `background-blend-mode`)
* JavaScript Vanilla (DOM, Clipboard API, lectura dinámica de `cssRules`)
* Google Fonts

## Estructura del proyecto
```text
ui-lab/
├── index.html
├── README.md
├── css/
│   ├── main.css        # Layout general, menú lateral y visor de código
│   ├── paletas.css     # Colección Olimpo
│   ├── zodiaco.css     # Colección Zodíaco (pestañas con :has())
│   ├── keyframes.css   # Animaciones @keyframes
│   ├── hovers.css      # 54 efectos :hover
│   └── efectos.css     # Fondos y partículas en CSS puro
└── js/
    └── app.js          # Navegación, lector dinámico de CSS y copiado

## Créditos de imágenes
- **Zodíaco:** Todas las ilustraciones zodiacales fueron realizadas por [Saiyre](https://www.artstation.com/saiyre). Todos los créditos para ella como autora y creadora de estas ilustraciones.
- **Mitología (`:root`):** La mayoría de las imágenes pertenecen a los juegos *Smite* y *Age of Mythology* y fueron utilizadas únicamente con fines ilustrativos y de inspiración.
- **Olimpo:** Ilustración de [Joshua Bermudez](https://www.artstation.com/joshuabermudez).
- **Imagenes de Flores** provenientes de unplash