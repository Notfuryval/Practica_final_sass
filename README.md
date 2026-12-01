# Práctica 3.1: Maquetación Responsive con SASS y Vite

## Autor

José Montoro Rojas

## Práctica y asignatura

- **Práctica:** P3.1 Maquetación Responsive con SASS y Vite
- **Asignatura:** Diseño de Interfaces (DIW), S2DAW

## Descripción

Web responsive de **Sucker's Shadows**, un concepto de RPG de combate (souls-like). Tiene dos páginas:

- `index.html`: landing con la presentación del juego y preguntas frecuentes.
- `formulario.html`: registro con validación en JavaScript y popup de aviso.

Está maquetada con HTML semántico y SASS (variables, mixins, mapas, anidamiento y media queries) y compilada con Vite.

### Estructura del proyecto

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

### Diseño responsive

| Breakpoint | Ancho                |
| ---------- | -------------------- |
| `small`    | hasta 599px          |
| `medium`   | de 600px a 1199px    |
| `large`    | a partir de 1200px   |

## Instrucciones de ejecución

Necesitas [Node.js](https://nodejs.org/) 20.19 o superior (en la rama 22, 22.12 o superior). Desde la raíz del proyecto:

```bash
npm install  
npm run dev     
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173/).

Para generar y probar la versión de producción:

```bash
npm run build    
npm run preview 
```

> No abras los `index.html` con doble clic: el navegador bloquea los archivos locales y la página se ve sin estilos.

## Enlaces

- **Código fuente en GitHub:** https://github.com/Notfuryval/Practica_final_sass
- **Página desplegada en GitHub Pages:** https://notfuryval.github.io/Practica_final_sass/
- **Prototipo en Figma:** https://www.figma.com/design/p2fQ3mszZrOp7vHagPnTB4/Sucker-s-shadows?node-id=47-1160&t=I4I8eTUZnlow8xeZ-1
