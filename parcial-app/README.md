# 🛸 Rick and Morty App

Aplicación web desarrollada en **React** que consume la [Rick and Morty API](https://rickandmortyapi.com/) y presenta los personajes de la serie de forma visual e interactiva, incluyendo un visor de modelos **3D** integrado en la experiencia de usuario.

---

## 🚀 ¿Cómo ejecutarla?

### Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

### Instalación y arranque

```bash
# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Build para producción

```bash
npm run build
npm run preview
```

---

## 🌐 API utilizada

**Rick and Morty API** — [https://rickandmortyapi.com/](https://rickandmortyapi.com/)

- **Endpoint principal:** `GET https://rickandmortyapi.com/api/character`
- **Sin autenticación** — es completamente pública y gratuita
- Retorna un listado paginado de personajes con nombre, estado (vivo/muerto/desconocido), especie, imagen y más

---

---

## 🎮 ¿Cómo usar la app?

1. Al abrir la app se cargan los primeros 20 personajes desde la API
2. Haz **click en cualquier personaje** para ver su modelo 3D en el panel lateral
3. Usa el **buscador** para filtrar por nombre en 08tiempo real
4. Filtra por **estado** (Todos / Vivos / Muertos / Desconocido) con los botones
5. Presiona la **estrella ⭐** en cualquier tarjeta para guardarlo como favorito
6. Cambia a la pestaña **Favoritos** para ver solo los personajes guardados
7. Los favoritos se mantienen aunque recargues la página (guardados en `localStorage`)

---

## 🗂️ Componentes principales

### `App.jsx`
Componente raíz. Maneja el fetch a la API, los estados globales (`loading`, `error`, `characters`, `selectedCharacter`), la lógica de filtros y favoritos, y el layout general.

### `CharacterCard.jsx`
Tarjeta de personaje. Recibe `char`, `onSelect`, `isSelected`, `isFavorite` y `onToggleFavorite` como props. Muestra imagen, nombre, estado y el botón de favorito.

### `Model3D.jsx`
Visor 3D usando `@google/model-viewer`. Recibe el personaje seleccionado y renderiza un modelo `.glb` diferente según el `id` del personaje. Incluye estados de carga y error del modelo.

### `Loader.jsx` / `Error.jsx`
Componentes de UI para los estados intermedios de la aplicación.

---

## 🛠️ Tecnologías

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [@google/model-viewer](https://modelviewer.dev/) — elemento 3D
- [Rick and Morty API](https://rickandmortyapi.com/) — datos
- CSS nativo con media queries para responsive

---

