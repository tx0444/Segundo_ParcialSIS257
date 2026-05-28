# parcial2_krba — Gestión de Programas de Postgrado

Sistema full-stack: API NestJS + interfaz Vue/Vite.

## Requisitos

- Node.js 18+
- PostgreSQL en `localhost:5432`
- Base de datos `parcial2_krba` y usuario `usrparcial2` (ver `be_p2_krba/.env`)

### Comprobar PostgreSQL

```powershell
cd be_p2_krba
npm run db:check
```

Debe mostrar `PostgreSQL OK: { ok: 1 }`. Si falla, inicia el servicio PostgreSQL y crea la base/usuario según tu material del curso.

## Arranque rápido (recomendado)

Desde la raíz del proyecto:

```powershell
cd "C:\Users\Tx098\Desktop\Nueva carpeta (5)\parcial2_krba"
npm install
npm run dev
```

Esto inicia en paralelo:

| Servicio | Puerto | URL |
|----------|--------|-----|
| Backend (API) | 3000 | http://localhost:3000/api (Swagger) |
| Frontend (UI) | 5173 | http://localhost:5173/ (se abre en el navegador) |

## Arranque por separado

**Terminal 1 — Backend**

```powershell
cd be_p2_krba
npm install
npm run start:dev
```

**Terminal 2 — Frontend**

```powershell
cd fe_p2_krba
npm install
npm run dev
```

Abre **http://localhost:5173/** para la interfaz. No uses el puerto 3000 para la UI.

## Verificación

1. Swagger: http://localhost:3000/api
2. Aplicación: http://localhost:5173/
3. Si la lista de programas falla, revisa que PostgreSQL esté activo y que el backend haya arrancado sin errores.
