import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link
          href="/photos"
          className="px-4 py-3 bg-orange-600 text-white text-md rounded-lg hover:bg-orange-700"
      >
        Photos Page
      </Link>
    </div>
  );
}
