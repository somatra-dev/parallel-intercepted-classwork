import Link from "next/link";
import { getPhotoById } from "@/lib/photos";
import Image from 'next/image'

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = getPhotoById(id);

  if (!photo) {
    return (
      <main className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Photo not found</h1>
          <Link
            href="/photos"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Back to Photos Gallery
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/photos"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Back to Photos Gallery
          </Link>
        </div>
        <div className="bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden">
          <Image
              width={1000}
              height={1000}
              src={photo.src}
              alt={photo.alt}
              className="w-full h-auto"
          />
        </div>
        <div className="mt-6">
          <h1 className="text-2xl font-bold mb-2">{photo.alt}</h1>
          <p className="mt-4 text-sm text-zinc-500">
            Photo ID: {id} — This is the full page view.
          </p>
        </div>
      </div>
    </main>
  );
}
