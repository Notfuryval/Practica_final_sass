# P3.1 Maquetación con Vite y SASS

> S2DAW Diseño de Interfaces
> Autor: José Montoro Rojas

## 1. Descripción

Web responsive de **Sucker's Shadows**, un concepto de RPG de combate (souls-like). Tiene dos páginas:

- `index.html`: landing con la presentación del juego y preguntas frecuentes.
- `formulario.html`: registro con validación en JavaScript y popup de aviso.

Está maquetada con HTML semántico y SASS (variables, mixins, mapas, anidamiento y media queries) y compilada con Vite.

## 2. Estructura

```
src/
├── assets/              # imágenes
├── styles/
│   ├── _variables.scss  # colores, tipografía, espacios y medidas
│   ├── _mixins.scss     # breakpoints (respond-to) y botón
│   ├── _globals.scss    # reenvía variables y mixins
│   ├── _layout.scss     # estilos generales y contenedor
│   ├── _header.scss     # cabecera y menú
│   ├── _footer.scss     # pie de página
│   ├── _buttons.scss    # botones
│   ├── _components.scss # textos, chips, tarjetas, campos, casillas y popup
│   ├── _sections.scss   # secciones de las páginas
│   └── main.scss        # importa los parciales
├── index.html
├── formulario.html
└── main.js
docs/                    # web compilada que sirve GitHub Pages
```

## 3. Puesta en marcha

```bash
npm install      # instala las dependencias
npm run dev      # servidor de desarrollo
npm run build    # genera la carpeta docs
```

## 4. Diseño responsive

| Breakpoint | Ancho                |
| ---------- | -------------------- |
| `small`    | hasta 599px          |
| `medium`   | de 600px a 1199px    |
| `large`    | a partir de 1200px   |

## 5. Enlaces de interés

[Página desplegada en GitHub Pages](https://github.com/Notfuryval/Pr-ctica_Final_Sass.git)
