<p align="center">
  <br/>
  <a href="https://www.comfama.com">
    <img alt="Gatsby" src="https://images.ctfassets.net/gkhyeghj07ak/38O44ZEBecqm7PU7oP8iGp/9e0fc999340233038f84d36d5e2bf6e4/magenta.svg" width="200"/>
  </a>
</p>

<h1 align="center">Gatsby Front Baseline, Comfama</h1>

Bienvenido al repositorio de Gatsby Front Baseline de Comfama. Aquí encontrarás una base sólida para iniciar tu proyecto de frontend con GatsbyJS, siguiendo las mejores prácticas del equipo de tecnología de Comfama.

## Características

Este proyecto base incluye configuraciones preestablecidas para:

- **Pruebas unitarias con JEST**
- **Configuración de reglas ESLINT y HUSKY**
- **Ejemplo de página estática y SSR (Server-Side Rendering)**
- **Ejemplo de página generada programáticamente con la API de Gatsby, CreatePages**
- **Configuración de Pipeline para sitio web estático o SSR (con Docker)**
- **Configuración de la Librería de Componentes UI de Comfama**

## 🛼 Comenzando

### 1. Instalar dependencias

Asegúrate de tener instalados NodeJS (v20.14.0) y NPM (v10.7.0).

```shell
npm install
```

### 2. Iniciar el servidor de desarrollo

Utiliza el siguiente comando para iniciar el servidor de desarrollo de Gatsby:

```shell
npm start
```
Tu sitio estará disponible en http://localhost:8000

## 🚀 Compilar el proyecto

Utiliza el siguiente comando para generar el build del proyecto:

```shell
npm run build:pdn
```

No olvides verificar el uso del parámetro "pathPrefix" en el archivo gatsby-config.ts, y revisar los comandos de build en el package.json.

## ⚗️ Pruebas unitarias y ESLint

Para ejecutar las pruebas unitarias del proyecto, utiliza el siguiente comando:

```shell
npm run test

npm run test-junit
npm run coverage
```
Este repositorio incluye reglas de ESLint que garantizan la sintaxis y el formato consistentes de los archivos fuente. Además, con la ayuda de Husky, todos los commits y push de Git pasarán por una revisión de linter y pruebas unitarias antes de ser ejecutados, asegurando la calidad del código.