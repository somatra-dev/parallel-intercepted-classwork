import Link from "next/link";
import { photos } from "@/lib/photos";
import Image from 'next/image'

export default function PhotosPage() {
    return (
        <main className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href="/"
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                        Back to Home-Page
                    </Link>
                </div>
                <h1 className="text-3xl font-bold mb-8">Photo Gallery</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {photos.map((photo) => (
                        <Link
                            key={photo.id}
                            href={`/photos/${photo.id}`}
                            className="group relative aspect-[3/2] overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800"
                        >
                            <Image
                                width={1000}
                                height={1000}
                                src={photo.src}
                                alt={photo.alt}
                                className="object-cover w-full h-full transition-transform group-hover:scale-105"
                            />

                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
