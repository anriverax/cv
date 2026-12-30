/** Medidas del hero en % del cuadro, compartidas por el HTML y la escena 3D. */
export const ring = { x: 50, y: 53, radius: 36 };

const width = 84;
const height = (width * 824) / 880;
export const photoBox = { x: 8, y: ring.y + ring.radius - height + 2, width, height };
