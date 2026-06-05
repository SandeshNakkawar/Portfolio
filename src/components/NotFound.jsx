import React, { useEffect, useState } from 'react';
import { Home, ArrowLeft, Code2 } from 'lucide-react';

function NotFound() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center relative overflow-hidden px-4">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(120,119,198,0.1)_1px,transparent_1px)] bg-[length:24px_24px] opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5" />

      {/* Floating decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-400/10 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative text-center max-w-lg mx-auto">
        {/* 404 number */}
        <div className="relative mb-6">
          <h1 className="text-[10rem] sm:text-[12rem] font-black leading-none bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 select-none">
            404
          </h1>
          {/* Glow effect */}
          <div className="absolute inset-0 text-[10rem] sm:text-[12rem] font-black leading-none text-blue-500/10 dark:text-blue-400/10 blur-2xl select-none">
            404
          </div>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl">
            <Code2 className="w-10 h-10 text-blue-500 dark:text-blue-400" />
          </div>
        </div>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          Page not found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-2">
          Looks like this route doesn't exist{dots}
        </p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-10">
          The page you're looking for may have been moved or deleted.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <Home size={18} />
            Back to Home
          </a>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 font-semibold rounded-full shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Fun footer note */}
        <p className="mt-12 text-xs text-gray-400 dark:text-gray-600 font-mono">
          Error 404 · Sandesh Nakkawar Portfolio
        </p>
      </div>
    </div>
  );
}

export default NotFound;
