export default function ErrorState({ onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <p className="text-red-600 font-semibold">⚠️ Failed to load data.</p>
      <button
        className="mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        onClick={onRetry}
      >
        Retry
      </button>
    </div>
  );
}
