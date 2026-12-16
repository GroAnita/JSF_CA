import Link from "next/link";

/** Shown when the product page calls `notFound()`, e.g. for a wrong link. */
export default function ProductNotFound() {
  return (
    <main className="flex flex-col items-center mx-auto p-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
        Product not found
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-100">
        This product does not exist, or the link is wrong.
      </p>
      <Link href="/" className="mt-4 px-4 py-1 bg-blue-950 text-white rounded">
        Back to products
      </Link>
    </main>
  );
}
