# Sanitarios & Ferretería — Catálogo Digital Mayorista (B2B)

Catálogo digital interactivo orientado a **ferreterías, corralones de materiales, casas de sanitarios y plomeros** en **Tucumán y el NOA (Argentina)**.

Diseñado con estética industrial de *Hardware Store* (tipografía `Barlow Condensed` + `Roboto` + `Roboto Mono`, fondo claro para integración limpia de fotos de producto recortadas, azul petróleo `#1E3A5F`, naranja terracota `#D9532F` y verde WhatsApp `#16A34A`), pensado para buscar rápido por **código SKU**, armar listas de pedido y cotizar directamente por **WhatsApp** sin precios publicados ni checkout online.

---

## Características Principales (Fase 1 — Demo Interactiva Frontend)

- **Buscador instantáneo por Código SKU, producto o marca** integrado en el Header (disponible en todo el sitio) y en el Catálogo:
  - Si buscás un código específico (ej. `PP 138` o `PP 102`), filtra el artículo correspondiente (`Niple 1/2"`) y **preselecciona automáticamente** la medida exacta (`12 cm` / `PP 138`).
- **Catálogo real de Polipropileno Roscado (25 familias · 87 códigos SKU):**
  - **Accesorios de Polipropileno (GP — Ginyplas):** 22 líneas completas (Codos H-H / M-H / Reducción, Tes H-H-H / Reducción, Cuplas, Tapones, Tapas, Entrerroscas, Unión Doble, Conexión p/Tanque, Niples 1/2" · 3/4" · 1" de 6 a 25 cm, Bujes y Curvas 90°/45°).
  - **Caños de Polipropileno (GP y Baires):** Bicapa 4 m (GP), Bicapa 6 m (Baires) y Tricapa 6 m (Baires).
- **Filtros de Hardware Store + Vista Grilla / Lista Técnica:**
  - Sidebar izquierdo con filtros por **Categoría**, **Marca** (`GP`, `Baires`) y **Medida / Diámetro** (`1/2"`, `3/4"`, `1"`, Reducciones, Niples cm).
  - Selector de **Vista Grilla** y **Vista Lista Técnica por filas**.
- **Tarjetas y Ficha Técnica (`/producto/:slug`) interactivas:**
  - Pastillas rectangulares de medidas que actualizan el **SKU en tiempo real**.
  - Botón **Consultar** (abre WhatsApp con mensaje prearmado del artículo, medida y código) y **+ Sumar** (agrega el SKU a la lista de pedido).
  - Tabla completa de variantes/SKUs en la ficha técnica para sumar múltiples diámetros en un paso.
- **Drawer "Mi Lista de Pedido" (Zustand persistente):**
  - Botón flotante con contador (y barra fija inferior en mobile).
  - Control de cantidades `+ / -` por código SKU y botón **"Enviar lista por WhatsApp"** con resumen estructurado listo para cotizar.
- **Secciones Comerciales y Flujo B2B:**
  - **Inicio (`/`)**: Banner industrial horizontal, franja operativa, accesos por categoría/marca y destacados.
  - **Marcas (`/marcas`)**: Líneas oficiales GP (Ginyplas) y Baires (Bairesplast).
  - **Quiénes Somos (`/empresa`)**: Cobertura logística en Tucumán y todo el NOA.
  - **Contacto (`/contacto`)**: Canales directos + formulario validado (`react-hook-form` + `zod`) con despacho directo a WhatsApp.
  - **Quiero ser cliente (`/quiero-ser-cliente`)**: Formulario de alta mayorista (Comercio, Rubro, CUIT, Provincia, Localidad, preferencia de contacto) con confirmación y opción para acelerar por WhatsApp.
  - **Ingresar (Modal B2B)**: Acceso con botón de prueba 1-clic (**Cliente Demo — Ferretería Norte S.R.L.**) que muestra estado de cuenta habilitada manteniendo los precios a cotizar.

---

## Personalización Rápida

Todos los datos comerciales (nombre del negocio, badge de demo, WhatsApp, horarios, correo y ubicación) se editan en un único archivo:

- [`frontend/src/config/siteConfig.js`](frontend/src/config/siteConfig.js)
- Catálogo y variantes/SKUs: [`frontend/src/assets/catalogo.js`](frontend/src/assets/catalogo.js)

---

## Stack Tecnológico

- **Frontend:** React 19, Vite 8, Tailwind CSS 3, React Router DOM 7, Zustand (persist), React Hook Form, Zod, Lucide React, React Hot Toast.
- **Backend (reservado para Fase 2):** Node.js, Express, Prisma ORM, PostgreSQL (estructura base incluida en `backend/` para futura integración de catálogo dinámico, alta de cuentas B2B y panel administrativo).

---

## Ejecución Local

```bash
cd frontend
npm install
npm run dev
```

Compilación de producción:

```bash
cd frontend
npm run build
```

---

## Despliegue en Vercel (Frontend)

1. Importar este repositorio en [Vercel](https://vercel.com/new).
2. En **Root Directory**, seleccionar **`frontend`**.
3. Framework Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Las rutas SPA ya están configuradas en [`frontend/vercel.json`](frontend/vercel.json). No requiere variables de entorno para la Fase 1.

---

Desarrollado por **Pablo Harrod**.
