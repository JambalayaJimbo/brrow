// Production wrapper — ESM dynamic import of the compiled server
// For development use: `yarn dev:server` (runs the TypeScript source)
(async () => {
  try {
    await import('./dist/index.js');
  } catch (err) {
    console.error('Compiled server not found or failed to load — run `yarn build:server` or use `yarn dev:server`.', err);
    process.exit(1);
  }
})();
