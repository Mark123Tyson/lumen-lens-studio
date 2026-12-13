// Looks up images in src/assets by file name (names are set in site.config.js)
const files = import.meta.glob('./assets/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });

export const asset = (name) => files[`./assets/${name}`];
