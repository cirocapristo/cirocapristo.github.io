# cirocapristo.github.io

Página principal que presenta los juegos de [cirocapristo](https://github.com/cirocapristo). Está hecha con [Astro](https://astro.build) y se publica en https://cirocapristo.github.io/.

## Ejecutar

Necesitas Node 22.23 o posterior (el archivo `.nvmrc` indica la versión 24).

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # versión estática en dist/
```

## Añadir un juego

1. Pon una captura en `src/assets/` (por ejemplo, de 1440 × 900).
2. Añade una entrada en `src/data/projects.ts`. El campo `repo` debe coincidir con el nombre del repositorio, porque el juego se sirve en `https://cirocapristo.github.io/<repo>/`.

## Publicación

`.github/workflows/deploy.yml` compila y publica el sitio con cada push a `main`. Como el repositorio se llama `cirocapristo.github.io`, el sitio se sirve en la raíz del dominio, y los demás repos con Pages siguen funcionando en sus rutas (`/mitologia/`, `/browstar/`…).
