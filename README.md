# Esteban Alfonso Pacheco Serralta

Aplicación Pokédex construida con **React 18 + TypeScript + Vite + Redux Toolkit**.  
Muestra todos los Pokémon paginados desde el inicio, con búsqueda difusa por nombre, tipo y evolución.

---

## Requisitos previos

| Herramienta | Versión mínima | Verificar con |
|-------------|---------------|---------------|
| **Node.js** | 18 o superior | `node -v`     |
| **npm**     | 9 o superior  | `npm -v`      |

> Descarga Node.js en: https://nodejs.org (versión LTS recomendada)

---

## Instalación paso a paso

### 1. Descomprime el proyecto

Extrae el contenido del ZIP en una carpeta de tu elección, por ejemplo:
- Windows: `C:\proyectos\pokedex`
- macOS/Linux: `~/proyectos/pokedex`

### 2. Abre la terminal en esa carpeta

**Windows:** Abre el Explorador, navega a la carpeta `pokedex`, haz clic en la barra de direcciones, escribe `cmd` y presiona Enter.

**macOS:** Abre Terminal, escribe `cd ` y arrastra la carpeta al terminal.

**Linux:**
```bash
cd ~/proyectos/pokedex
```

### 3. Instala las dependencias

```bash
npm install
```

### 4. Inicia el servidor de desarrollo

```bash
npm run dev
```

Verás:
```
  ➜  Local:   http://localhost:5173/
  En caso de estar ocupado el puerto, pasa al siguiente (5174)
```

### 5. Abre la aplicación

Ve a tu navegador y visita: **http://localhost:5173**

---

## 📜 Scripts disponibles

| Comando          | Descripción                              |
|------------------|------------------------------------------|
| `npm run dev`    | Servidor de desarrollo con hot-reload    |
| `npm run build`  | Compilar para producción en `/dist`      |
| `npm run preview`| Previsualizar el build de producción     |

---

## ✨ Funcionalidades

- **Listado inicial**: al abrir la app se muestran todos los Pokémon paginados de 6 en 6
- **Búsqueda difusa**: tolera hasta 2 errores tipográficos usando distancia Levenshtein
- **Resultados ampliados**: la búsqueda devuelve también Pokémon del mismo tipo y evoluciones
- **Botón "Ver todos"**: aparece al buscar y regresa al listado completo inicial
- **Paginación completa**: botones ◂ ▸ + campo numérico con Enter + modal si la página no existe
- **Diseño responsivo**: 2 columnas en móvil, hasta 4+ en escritorio
- **Código en español**: variables, funciones, tipos y comentarios en español

---

## ⚙️ Convenciones del código

- **Arrow functions exclusivamente** — cero usos de `function`
- **Nombres en español** — `establecerPagina`, `alCambiarTermino`, `irAlInicio`, etc.
- **CSS Modules** — estilos encapsulados por componente, sin colisiones
- **Un componente por carpeta** — con `index.ts` barrel para imports limpios, no pasar valores espagueti
- **Hooks personalizados** — `useBuscador`, `usePaginacion` separan la lógica de la vista
- **Principios SOLID** — cada módulo tiene una única responsabilidad
- **Exclusión del uso del tipo Var para evitar problemas de seguridad** - Uso de let y const como buena práctica 
- **Colocar el código dentro de carpeta src y dist** - siguiendo convenciones para apps, web, así como la creación de una carpeta dist siguiendo las buenas prácticas, dado que varios sitios para desplegar sitios web, tienen por defecto la configuración de usar la carpeta dist

---

## ❓ Solución de problemas

**`node: command not found`**
→ Node.js no está instalado. Ve a https://nodejs.org

**`npm install` falla con errores de red**
→ Verifica tu conexión. Si hay proxy corporativo: `npm config set proxy http://proxy:puerto`

**El puerto 5173 está ocupado**
→ Vite usa automáticamente el siguiente puerto disponible. Revisa la terminal.

**Las imágenes tardan en cargar**
→ La PokéAPI puede estar lenta. Es normal; las imágenes se cargan de forma lazy. Aún así carga en menos de un segundo.
