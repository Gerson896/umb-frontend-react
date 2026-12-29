<p align="center"><picture><source media="(max-width: 767px) and (prefers-color-scheme: light)" srcset="docs/banner-light-mobile.svg"><source media="(max-width: 767px)" srcset="docs/banner-dark-mobile.svg"><source media="(prefers-color-scheme: light)" srcset="docs/banner-light.svg"><img src="docs/banner-dark.svg" width="100%" alt="Tareas Umb / Web: Interfaz en React para crear, completar y eliminar tareas."></picture></p>

Frontend de un taller de desarrollo web: una lista de tareas en React que guarda todo a través de una API propia. El backend está en **[umb-web-taller](https://github.com/Gerson896/umb-web-taller)**.

<p align="center"><img src="docs/captura.png" width="80%" alt="Lista de tareas con filtros, tareas pendientes y completadas"></p>

## Qué hace

- Crea, completa y elimina tareas guardadas en la API.
- Filtra por todas, pendientes o completadas, y cuenta las que faltan.
- Informa mientras carga y, si la API falla, avisa y permite reintentar.
- Se adapta al móvil y se puede usar con teclado y lector de pantalla.

## Arquitectura

```mermaid
flowchart LR
    U[Usuario] --> A[App.js<br/>interfaz y estado]
    A --> S[api.js<br/>peticiones]
    S -->|fetch| B[API en PHP]
    B --> P[(PostgreSQL)]
    B -->|JSON| S
```

| Acción | Función en `api.js` | Petición |
|---|---|---|
| Cargar la lista | `listarTareas` | `GET /` |
| Agregar | `crearTarea` | `POST /` |
| Completar | `actualizarTarea` | `PATCH /` |
| Eliminar | `eliminarTarea` | `DELETE /?id=` |

```mermaid
sequenceDiagram
    actor U as Usuario
    participant A as App.js
    participant B as API
    A->>B: GET / al iniciar
    B-->>A: Lista de tareas
    U->>A: Escribe un título y pulsa Agregar
    A->>B: POST / con el título
    B-->>A: Tarea creada
    A->>U: Aparece al principio de la lista
```

## Ejecutarlo en local

Necesitas Node.js y la [API](https://github.com/Gerson896/umb-web-taller) en marcha.

```bash
git clone https://github.com/Gerson896/umb-frontend-react.git
cd umb-frontend-react
npm install
npm start
```

Para usar tu propia API, copia `.env.example` como `.env.local` y cambia `REACT_APP_API_URL`. La aplicación abre en `http://localhost:3000`.

| Comando | Para qué |
|---|---|
| `npm start` | Servidor de desarrollo |
| `npm test` | Pruebas de la interfaz |
| `npm run build` | Versión de producción en `build/` |
| `npm run deploy` | Publica `build/` en la rama `gh-pages` |

El flujo de `.github/workflows/static.yml` prueba, compila y publica la aplicación en GitHub Pages con cada cambio en `main`.

## Estructura

```text
└── src/
    ├── App.js        Interfaz y estado
    ├── api.js        Comunicación con la API
    ├── App.test.js   Pruebas
    └── App.css       Estilos
```

---

<p align="center"><a href="https://github.com/Gerson896">Gerson Chamorro</a> · <a href="https://gerson-chamorro-portfolio.web.app/">Portafolio</a></p>
