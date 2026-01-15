export interface Photo {
  id: string;
  src: string;
  alt: string;
}

export const photos: Photo[] = [
  { id: "1", src: "https://picsum.photos/id/10/600/400", alt: "Photo1"},
  { id: "2", src: "https://picsum.photos/id/11/600/400", alt: "Photo2"},
  { id: "3", src: "https://picsum.photos/id/12/600/400", alt: "Photo3" },
  { id: "4", src: "https://picsum.photos/id/13/600/400", alt: "Photo4"},
  { id: "5", src: "https://picsum.photos/id/14/600/400", alt: "Photo5"},
  { id: "6", src: "https://picsum.photos/id/15/600/400", alt: "Photo6"},
];

export function getPhotoById(id: string): Photo | undefined {
  return photos.find((photo) => photo.id === id);
}
