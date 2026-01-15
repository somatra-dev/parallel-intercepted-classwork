import Modal from "@/components/shadcn-studio/dialog/Modal";
import { getPhotoById } from "@/lib/photos";
import Image from "next/image";

export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = getPhotoById(id);

  if (!photo) {
    return null;
  }

  return (
    <Modal title={photo.alt}>
      <div className="overflow-hidden">
        <Image
            width={1000}
            height={1000}
            src={photo.src}
            alt={photo.alt}
            className="w-full h-auto"
        />
        <div className="px-6 py-4">
          <p className="text-sm text-muted-foreground">
            {photo.description}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Photo ID: {id}
          </p>
        </div>
      </div>
    </Modal>
  );
}
