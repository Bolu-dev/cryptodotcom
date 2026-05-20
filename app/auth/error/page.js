"use client";

import { useSearchParams } from "next/navigation";

export default function ErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#0a0a0f] text-white">
      <h1 className="text-2xl font-bold mb-4">Authentication Error</h1>
      <p className="text-gray-400">
        Error: {error || "Unknown error occurred"}
      </p>
      <a href="/login" className="mt-4 text-purple-light underline">
        Back to Login
      </a>
    </div>
  );
}
