# Cuenta Familia

Prototipo web **mobile first** de la Cuenta de Administración Familiar: presupuesto compartido,
tarjetas por integrante, bloqueos, Código Cash y trazabilidad de pagos.

Todos los datos son **mock locales** (`src/data/mock.js`). No hay backend ni base de datos:
los cambios viven en memoria y se reinician al recargar la página.

## Stack

- [Vite](https://vite.dev) + React 18 (sin router: la navegación es una pila de pantallas en estado)
- CSS plano en `src/styles.css`, tipografía Ubuntu desde Google Fonts

## Desarrollo

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run preview` sirve la carpeta `dist/` ya compilada.

## Estructura

```
src/
  App.jsx                 Shell del teléfono + tabla de pantallas
  state/
    AppContext.jsx        Estado global, temporizadores (toast, código cash)
    derive.js             Valores derivados de cada pantalla (colores, formatos, handlers)
  data/mock.js            Integrantes, movimientos, bloqueos, catálogo y estado inicial
  lib/format.js           Formato de moneda RD$ y fecha
  screens/                Una pantalla por archivo
  components/             Header, barra inferior, menú lateral, vistas de dependiente, UI base
```

## Pantallas

`app` (inicio) · `products` · `offer` (activación) · `hub` (Cuenta Familia) · `member` (detalle
de integrante) · `budget` (presupuesto compartido) · `addMember` · `cash` (Código Cash) ·
`alerts` (bloqueos) · `activity` (trazabilidad) · `spend` (distribución de gastos).

## Perfiles del prototipo

El menú lateral (☰) permite ver la app como **titular**, **dependiente mayor de edad** o
**dependiente menor de edad**, cada uno con su propia interfaz y permisos.

En ese mismo menú, el interruptor **Cuenta Familia activa** apaga el producto para recorrer la
oferta y el flujo de activación. También se puede abrir directamente con `?producto=inactivo`.

## Publicar en Vercel

El repositorio ya incluye `vercel.json`. Con el proyecto en GitHub/GitLab, impórtalo en Vercel:
detecta Vite, ejecuta `npm run build` y publica `dist/`. Desde la terminal:

```bash
npx vercel --prod
```
