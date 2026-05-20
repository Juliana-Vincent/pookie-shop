export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="text-8xl mb-6">😿</div>
      <h2 className="text-3xl font-display text-pookie-pink mb-4">Oops! Something went wrong</h2>
      <p className="text-gray-600 mb-8 max-w-md">{message.message}</p>
      <button 
        onClick={() => window.location.reload()}
        className="bg-pookie-pink text-white px-8 py-3 rounded-full font-bold hover:bg-pookie-blue transition-all"
      >
        Try Again ✨
      </button>
    </div>
  );
}