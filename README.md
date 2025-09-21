# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Multi-Counter

A simple React app to create multiple named counters with custom increment values.

## Features
- Add counters with a name and increment (e.g., 1, 5, 10)
- Increment, decrement, reset, and delete per counter
- Controlled form with basic validation (name required, increment > 0)
- Responsive layout with Tailwind

## Tech
- React + Vite
- Tailwind CSS

## Setup
```bash
npm install
npm run dev
