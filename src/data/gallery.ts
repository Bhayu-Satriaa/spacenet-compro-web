/**
 * Galeri dokumentasi operasional perusahaan SpaceNet.
 */
export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export const galleryItems: GalleryItem[] = [];

export const galleryTodoNote =
  "Dokumentasi foto kegiatan lapangan, instalasi, dan Network Operation Center (NOC) SpaceNet.";

