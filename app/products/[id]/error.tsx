"use client";

import Link from "next/link";

/** Shown when the product page throws, e.g. when the API is unavailable. */
export default function ProductError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="flex flex-col items-center mx-auto p-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
        Something went wrong
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-100">
        We could not load this product. Please try again.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 px-4 py-1 bg-blue-950 text-white rounded"
      >
        Try again
      </button>
      <Link
        href="/"
        className="mt-4 text-sm font-semibold text-gray-600 dark:text-blue-200"
      >
        Back to products
      </Link>
    </main>
  );
}
