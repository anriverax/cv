export interface Project {
  /** Clave de los textos en messages/{en,es}.json > Projects.items */
  id: "wedding" | "exampleBooking" | "exampleInventory";
  url?: string;
  image?: string;
  /** Proyecto ficticio: se muestra con la etiqueta "Ejemplo". */
  isExample?: boolean;
}

// Para quitar los ejemplos, borra las dos lineas con `isExample: true`.
export const projects: Project[] = [
  {
    id: "wedding",
    url: "https://wedding.innovacoresv.com/",
    image: "https://wedding.innovacoresv.com/images/slider/civil_marriage_kiss.jpg"
  },
  { id: "exampleBooking", isExample: true },
  { id: "exampleInventory", isExample: true }
];
