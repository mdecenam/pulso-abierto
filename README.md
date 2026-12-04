# Pulso Abierto

Aplicación web pública, accesible y responsiva que consulta en tiempo real las cotizaciones en dólares estadounidenses (USD) de **Bitcoin (BTC)**, **Ethereum (ETH)** y **Solana (SOL)** utilizando la API pública de CoinGecko.

## Enlace de la aplicación desplegada

- **URL pública (Vercel):** [https://pulso-abierto4mdecena.vercel.app/](https://pulso-abierto4mdecena.vercel.app/)

## Tecnologías principales

- **React 19** y **TypeScript**
- **Vite** (entorno de desarrollo y empaquetado productivo)
- **React Router** (enrutamiento dinámico y manejo de rutas no encontradas)
- **Zod** (validación de esquema del formulario de consulta y filtrado)
- **Zustand** (estado global con persistencia selectiva en `localStorage` para favoritos)
- **Vitest**, **Testing Library** y **user-event** (pruebas automatizadas de componentes y servicio)

## Instalación y ejecución local

1. **Instalar dependencias:** `npm install`
2. **Ejecutar en modo desarrollo:** `npm run dev`
3. **Ejecutar pruebas automatizadas:** `npm run test`
4. **Ejecutar análisis estático (lint):** `npm run lint`
5. **Generar versión productiva (build):** `npm run build`
6. **Previsualizar el build productivo localmente:** `npm run preview`

## Registro de mejora de mantenibilidad

- **Problema identificado:** Duplicación de la configuración de `Intl.NumberFormat` para formatear importes en dólares estadounidenses dentro de `src/components/CryptoCard.tsx` y `src/pages/DetailPage.tsx`
- **Cambio realizado:** Se extrajo la lógica de formateo hacia una función utilitaria centralizada `formatUsdPrice` en `src/utils/formatters.ts` y se actualizaron ambos componentes para reutilizarla.
- **Comprobación sin regresiones:** Se ejecutaron `npm run test`, `npm run lint` y `npm run build`, verificando además en `npm run preview` que los precios continúan mostrándose con el mismo formato en el listado y en la vista de detalle.

## Verificación final

- **Pruebas ejecutadas:** `npm run test` (4/4 pruebas aprobadas en `cryptoService.test.ts` y `App.test.tsx`).
- **Build generado correctamente:** `npm run build` (`tsc --noEmit && vite build`) finalizado sin errores en carpeta `dist/`.
- **Preview comprobado:** Verificado localmente mediante `npm run preview` (carga de cotizaciones, validación de formulario, navegación y persistencia de favoritos sin errores en consola).
- **Despliegue realizado:** Publicado en Vercel (`https://pulso-abierto4mdecena.vercel.app/`) desde la rama `main` con soporte SPA (`vercel.json`) verificado en producción y vista móvil.
- **Fecha de verificación:** 04/12/2026
