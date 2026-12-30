/**
 * Trazos del logotipo. La «r» es la salpicadera y la «o» es la rueda que gira debajo (rodar → rodara);
 * todas las letras salen del mismo aro. Colores: tinta, rueda roja y «.mx» verde.
 * Es un dibujo, no texto: si cambia brand.name hay que volver a dibujarlo.
 */
export const LOGO_GREEN = "#22a55b";

type Inks = { ink: string; wheel: string; green?: string };

const paint = (svg: string, { ink, wheel, green = LOGO_GREEN }: Inks) =>
  svg.replaceAll("INK", ink).replaceAll("WHEEL", wheel).replaceAll("GREEN", green);

export const WORDMARK = { width: 766.88, height: 136, viewBox: "0 -136 766.88 136" };
const WORDMARK_BODY =
  '<path d="M13.5 0V-50A72.5 72.5 0 0 1 136.36 -102.15" fill="none" stroke="INK" stroke-width="27"/><circle cx="86" cy="-50" r="36.5" fill="none" stroke="WHEEL" stroke-width="27"/><circle cx="86" cy="-50" r="8.5" fill="WHEEL"/><circle cx="196.0" cy="-50" r="36.5" fill="none" stroke="INK" stroke-width="27"/><rect x="219.0" y="-136.0" width="27.5" height="136" fill="INK"/><circle cx="304.0" cy="-50" r="36.5" fill="none" stroke="INK" stroke-width="27"/><rect x="327.0" y="-100" width="27.5" height="100" fill="INK"/><rect x="361.5" y="-100" width="27.5" height="100" fill="INK"/><path d="M375.5 -50A36.5 36.5 0 0 1 439.12 -74.42" fill="none" stroke="INK" stroke-width="27"/><circle cx="499.0" cy="-50" r="36.5" fill="none" stroke="INK" stroke-width="27"/><rect x="522.0" y="-100" width="27.5" height="100" fill="INK"/><rect x="559" y="-22" width="22" height="22" fill="GREEN"/><path d="M598 0V-62M598 -29.78a22.22 22.22 0 0 1 44.44 0V0M642.44 -29.78a22.22 22.22 0 0 1 44.44 0V0" fill="none" stroke="GREEN" stroke-width="20"/><path d="M702.88 -62h24L766.88 0h-24Z" fill="GREEN"/><path d="M766.88 -62h-24L702.88 0h24Z" fill="GREEN"/>';

export const MARK = { width: 147, height: 147, viewBox: "0 -147 147 147" };
const MARK_BODY =
  '<path d="M13.5 0V-50A72.5 72.5 0 0 1 136.36 -102.15" fill="none" stroke="INK" stroke-width="27"/><circle cx="86" cy="-50" r="36.5" fill="none" stroke="WHEEL" stroke-width="27"/><circle cx="86" cy="-50" r="8.5" fill="WHEEL"/>';

export const wordmarkBody = (inks: Inks) => paint(WORDMARK_BODY, inks);
export const markBody = (inks: Inks) => paint(MARK_BODY, inks);

/** SVG completo como data URI, para los íconos e imágenes que se generan en el servidor. */
export function logoDataUri(kind: "mark" | "wordmark", inks: Inks) {
  const { viewBox, width, height } = kind === "mark" ? MARK : WORDMARK;
  const body = kind === "mark" ? markBody(inks) : wordmarkBody(inks);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}">${body}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
