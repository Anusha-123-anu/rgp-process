# RGP Project — quick start

This repository contains a small React + Vite client in `client/` and a simple Express server in `server/`.

Quick steps (Windows PowerShell):

1) Install server deps (root package.json contains `express` and `cors`)

```powershell
cd "C:\rgp process\rgp-project"
npm install
```

2) Install client deps and run the Vite dev server (separate terminal)

```powershell
cd "C:\rgp process\rgp-project\client"
npm install
npm run dev
```

3) Start the Express server (separate terminal)

```powershell
cd "C:\rgp process\rgp-project"
npm run start-server
```

Client dev server typically runs at `http://localhost:5173` and the server listens on `http://localhost:4000`.

Notes:
- For production, run `npm run build` in the `client/` folder; this creates `client/dist` — adjust server static path if needed.
- The client posts JSON to `http://localhost:4000/submit` when you click "Save Gate Pass".
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
