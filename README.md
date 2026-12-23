# Quest Campervans

Web multipágina y responsive para una empresa ficticia de alquiler de campers, maquetada con **HTML semántico, Sass modular y metodología BEM**, sin frameworks de CSS.

**Demo:** https://esti090.github.io/quest-campervans/

## Páginas

- **Inicio**: hero, beneficios, tipos de camper, testimonios y llamada a la acción.
- **Alquilar camper**: flota y fichas de modelos con características y precio.
- **Planificador**: rutas destacadas y opciones de viaje sostenible.
- **Comunidad**: foros, consejos con filtros, blog, galería, eventos y registro.
- **Siempre contigo**: formulario de reserva con opciones seleccionables.

## Tecnologías

HTML5 semántico · Sass (SCSS, sistema de módulos `@use` / `@forward`) · BEM · CSS Grid y Flexbox · JavaScript mínimo para el menú móvil

## Arquitectura de estilos

```
sass/
├── main.scss            # Punto de entrada: @use de cada capa
├── utilities/           # Tokens de diseño (color, tipografía, espaciado, breakpoints) y mixins (foco, flex, patrón de ondas)
│   └── _index.scss      # @forward 'variables'; @forward 'mixins';
├── base/                # Reset y tipografía global
├── components/          # Bloques reutilizables: .btn, .card, .hero, .form, .tag, .testimonial…
└── layout/              # Estructura: .container, .site-header, .section, .grid, .site-footer
```

Cada parcial importa las utilidades con `@use '../utilities' as *;` y cada carpeta expone sus parciales con un `_index.scss` y `@forward`.

### BEM

Las clases siguen `bloque__elemento--modificador`. Ejemplo de la tarjeta:

```html
<article class="card card--hover">
  <div class="card__media"><img class="card__image" …></div>
  <div class="card__body">
    <h3 class="card__title">Urban Nomad</h3>
    <p class="card__text">…</p>
  </div>
</article>
```

## Identidad visual

- Logo de Quest en la cabecera: el fondo se adapta al verde de la marca (`#1e4d3b`) con un filtro SVG (`feColorMatrix`), sin editar la imagen original.
- Patrón de ondas inspirado en la crin del unicornio, generado con el mixin `wave-pattern($stroke, $opacity)` como SVG en línea.

## Accesibilidad

- Enlace "Saltar al contenido", foco visible y `aria-current` en la navegación.
- Menú móvil con `aria-expanded`, filtros con `aria-pressed`.
- Formularios con `label` asociados, `fieldset`/`legend` y `autocomplete`.
- Respeta `prefers-reduced-motion`.

## Estructura del proyecto

```
├── index.html
├── pages/   # Resto de páginas
├── sass/    # Estilos fuente en SCSS
├── css/     # CSS compilado
├── js/      # Menú móvil y filtros
└── img/
```

## Qué aprendí

- Organizar estilos con el sistema de módulos de Sass (`@use` / `@forward`) y tokens de diseño.
- Nombrar componentes con BEM para que el CSS sea predecible y reutilizable.
- Maquetar diseños responsive mobile first con Grid y Flexbox.
- Mantener una navegación coherente y accesible entre varias páginas.

> La versión interactiva con JavaScript está en [quest-campervans-newone](https://github.com/esti090/quest-campervans-newone).
