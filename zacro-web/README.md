# ZACRO — página conceptual

Proyecto estático para abrir en Visual Studio Code y subir a Hostinger.

## Cómo verlo en tu computador

1. Abre esta carpeta en Visual Studio Code.
2. Instala la extensión **Live Server** si no la tienes.
3. Clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

## Cómo conectar Shopify

Abre `script.js` y cambia esta línea:

```js
const SHOPIFY_URL = "#";
```

Por el dominio o link de tu tienda:

```js
const SHOPIFY_URL = "https://zacro.myshopify.com";
```

o

```js
const SHOPIFY_URL = "https://comprar.zacro.com";
```

## Cómo subir a Hostinger

Sube estos archivos dentro de `public_html`:

- `index.html`
- `styles.css`
- `script.js`
- carpeta `assets`

No subas el `.zip`; sube el contenido de la carpeta.
