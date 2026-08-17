# Portfolio personal — Juan José Marco González

Página personal de una sola vista construida con Angular 21 (componentes standalone, signals y
control flow `@if` / `@for`). Es totalmente responsive y tiene tema claro/oscuro con conmutador.

## Cómo personalizarla

**Todo el contenido vive en un único fichero: [`src/app/data/profile.data.ts`](src/app/data/profile.data.ts).**
No hace falta tocar ningún componente para actualizar la web: edita ese fichero y listo.

| Campo            | Qué contiene                                                            |
| ---------------- | ----------------------------------------------------------------------- |
| `name`           | Nombre completo, sale en el hero y en la cabecera.                       |
| `headline`       | El titular de LinkedIn.                                                 |
| `location`       | Ubicación.                                                              |
| `tagline`        | Frase corta del hero. Va aparte de `about` para no repetir el mismo texto dos veces. |
| `careerStart`    | Inicio de la carrera en formato `'AAAA-MM'`. Alimenta el contador de "Años de experiencia". |
| `photo`          | Nombre del fichero dentro de `public/` (p. ej. `'perfil.jpg'`). Vacío = avatar con iniciales. |
| `resume`         | Nombre del PDF dentro de `public/` (p. ej. `'cv.pdf'`). Vacío = se oculta el botón de descarga. |
| `about`          | Array de párrafos de la sección "Acerca de".                            |
| `socials`        | Enlaces de contacto. `icon` acepta `linkedin`, `github`, `email`, `phone`, `web`. |
| `experience`     | Experiencia laboral, se pinta como cronología.                          |
| `education`      | Estudios.                                                               |
| `certifications` | Certificaciones. Si el array está vacío, el bloque no se muestra.       |
| `volunteering`   | Voluntariado. Si el array está vacío, el bloque no se muestra.           |
| `projects`       | Proyectos. Si el array está vacío, la sección entera desaparece (también del menú). |
| `skills`         | Grupos de tecnologías.                                                  |
| `languages`      | Idiomas y nivel.                                                        |

Las secciones que dependen de arrays vacíos se ocultan solas, así que puedes dejar sin rellenar lo
que no te interese.

### Foto y CV

Copia los ficheros a `public/` y referencia solo el nombre:

```
public/perfil.jpg   ->  photo: 'perfil.jpg'
public/cv.pdf       ->  resume: 'cv.pdf'
```

## Estructura

```
src/
├── index.html                  Metadatos, fuente Inter y script anti-parpadeo del tema
├── styles.scss                 Tokens de diseño (colores, radios, espaciados) y utilidades
└── app/
    ├── data/                   Modelo y datos del perfil  ← lo único que sueles editar
    ├── shared/                 Componente de iconos SVG y directiva de aparición al hacer scroll
    └── sections/               Una carpeta por sección de la página
        ├── site-nav/           Cabecera fija, menú móvil, scrollspy y conmutador de tema
        ├── hero/               Presentación
        ├── about/              Sobre mí
        ├── experience/         Cronología laboral
        ├── education/          Estudios y certificaciones
        ├── projects/           Proyectos (opcional)
        ├── skills/             Tecnologías e idiomas
        ├── contact/            Tarjetas de contacto
        └── site-footer/        Pie
```

## Comandos

```bash
npm start          # servidor de desarrollo en http://localhost:4200/
npm run build      # build de producción en dist/
npm test           # tests unitarios con Vitest
```

## Detalles de diseño

- **Responsive**: un solo layout fluido con `clamp()` y `grid` con `auto-fit`; los puntos de ruptura
  reales son 820 px (hero a dos columnas), 860 px (menú de escritorio) y 720 px (pie).
- **Tema**: la paleta clara está en `:root` y la oscura se aplica tanto por `prefers-color-scheme`
  como por el atributo `data-theme`, que guarda la elección en `localStorage`.
- **Accesibilidad**: enlace para saltar al contenido, `aria-label` en los botones de icono, foco
  visible y respeto por `prefers-reduced-motion`.
