"use client";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        🚀 Welcome to Next.js 15 with TailwindCSS
      </h1>

      <div className="flex gap-4">
        <button
          onClick={() => alert("Primary button clicked!")}
          className="px-6 py-3 rounded-xl font-semibold shadow-md bg-blue-600 text-white hover:bg-blue-700 transition duration-300"
        >
          Primary Button
        </button>

        <button
          onClick={() => alert("Secondary button clicked!")}
          className="px-6 py-3 rounded-xl font-semibold shadow-md bg-gray-200 text-black hover:bg-gray-300 transition duration-300"
        >
          Secondary Button
        </button>
      </div>
    </main>
  );
}
