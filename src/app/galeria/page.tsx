import PaginaEnConstruccion from "@/components/PaginaEnConstruccion";

export const metadata = { title: "Galería" };

export default function PaginaGaleria() {
  return (
    <PaginaEnConstruccion
      etiqueta="Galería"
      titulo="Un catálogo curado, por ocasión y estilo"
      descripcion="Aquí podrás recorrer todos nuestros ramos, filtrados por ocasión, estilo y color."
    />
  );
}
