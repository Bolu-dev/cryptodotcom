"use client";

function Error({ error, reset }) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-28 px-8 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold text-white mb-4">
        Could not load coin data
      </h2>
      <p className="text-gray-400 mb-8">
        CoinGecko API rate limit reached. Please wait a moment.
      </p>
      <button
        onClick={reset}
        className="bg-purple-primary hover:bg-purple-light text-white px-8 py-3 rounded-full font-semibold transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

export default Error;
