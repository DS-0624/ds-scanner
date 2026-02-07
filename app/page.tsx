import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-black text-black dark:text-white">
      {/* App Title */}
      <h1 className="text-5xl font-bold mb-4 tracking-tight">
        DS Scanner
      </h1>

      {/* Description */}
      <p className="text-xl text-zinc-500 mb-8 text-center max-w-lg">
        Upload your Data Structures or documents here to begin the scanning process.
      </p>

      {/* A Mock "Scan" Button */}
      <div className="flex gap-4">
        <button className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all">
          Start New Scan
        </button>
        
        <button className="px-6 py-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all">
          View History
        </button>
      </div>
    </main>
  );
}