import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center pt-3">Hello from page.tsx in the first directory</h1>
      <Link href="/second" className="text-blue-500 hover:underline">
        Go to Second Page
      </Link>
    </div>
  );
}