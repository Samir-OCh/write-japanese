# 日本語の練習 (Práctica de Escritura Japonesa)

Una aplicación web interactiva diseñada para aprender y practicar la escritura de caracteres japoneses (Hiragana, Katakana y Kanji). Creada con HTML, CSS y Vanilla JavaScript puro, sin dependencias externas, ideal para ser alojada fácilmente en plataformas estáticas como GitHub Pages.

## 🌸 Características Principales

*   **Tres Modos de Práctica:**
    *   **Hiragana (ひらがな):** Los 46 caracteres básicos.
    *   **Katakana (カタカナ):** Los 46 caracteres para palabras extranjeras.
    *   **Kanji (漢字):** 36 caracteres fundamentales agrupados por temáticas (naturaleza, números, personas, tiempo).
*   **Lienzo de Dibujo Interactivo:** Un canvas HTML5 que permite trazar los caracteres libremente. Incluye botones para deshacer el último trazo y limpiar el lienzo.
*   **Modo Guía:** Muestra una marca de agua sutil del carácter seleccionado en el fondo del lienzo para ayudar en el aprendizaje de la forma y las proporciones.
*   **Lectura en Romaji:** Todos los caracteres y ejemplos incluyen su lectura occidental (romaji) para facilitar la pronunciación.
*   **Constructor de Palabras:** Permite confirmar los caracteres dibujados y apilarlos para formar palabras completas visualmente.
*   **Ejemplos Prácticos (例文):** Muestra entre 2 y 3 palabras de ejemplo reales que contienen el carácter seleccionado, incluyendo su significado en español.
*   **Estilo Visual "Sakura":** Diseño inmersivo inspirado en la primavera japonesa con animaciones fluidas, efecto *glassmorphism* (vidrio esmerilado), sombras dinámicas y pétalos de cerezo animados de fondo.
*   **Totalmente Responsiva:** El diseño se adapta a pantallas de escritorio, tablets y dispositivos móviles.

## 📂 Estructura del Proyecto

```
japanesse_practice/
│
├── index.html       # Estructura de la aplicación y SVG decorativos
├── styles.css       # Estilos visuales, variables CSS, animaciones y diseño responsivo
├── app.js           # Lógica del canvas, estados, diccionarios de datos e interactividad
├── guia.yml         # Requerimientos originales del proyecto
└── README.md        # Este archivo
```

## 🚀 Cómo Empezar

Al ser una aplicación con arquitectura completamente estática, no requiere instalación de paquetes ni compilación.

1.  **Uso Local:**
    *   Simplemente clona o descarga este repositorio.
    *   Abre el archivo `index.html` directamente en cualquier navegador web moderno (Chrome, Firefox, Safari, Edge).

2.  **Despliegue en GitHub Pages:**
    *   Sube los archivos a un repositorio en GitHub.
    *   Ve a la configuración del repositorio (`Settings` > `Pages`).
    *   Selecciona la rama `main` o `master` y guarda.
    *   ¡Tu aplicación estará disponible públicamente en unos minutos!

## 🎨 Diseño y UI/UX

El diseño se centra en ofrecer una experiencia de usuario (UX) premium:
*   **Paleta de colores:** Rosas suaves, blancos cálidos y acentos magenta/rojo.
*   **Tipografía:** Fuentes limpias y modernas.
*   **Micro-interacciones:** Botones que responden al hover/click, desvanecimientos suaves, y elementos que se sienten tridimensionales.

## 🛠 Tecnologías Utilizadas

*   **HTML5:** Estructura semántica y API de Canvas.
*   **CSS3:** Flexbox, Grid, Custom Properties (Variables), Animaciones y Transformaciones.
*   **JavaScript (ES6):** Manipulación del DOM, eventos de puntero (ratón/táctil) y lógica de estado.
