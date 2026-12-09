const b = import.meta.env.BASE_URL;
/** site base URL with a trailing slash; prefix every internal link and asset with it */
export const u = b.endsWith("/") ? b : b + "/";
