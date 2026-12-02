/** Build a public asset URL that respects the configured Vite base path. */
export const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`
