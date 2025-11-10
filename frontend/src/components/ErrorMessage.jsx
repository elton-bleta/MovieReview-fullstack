const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-6 text-center">
      <p className="text-red-500 text-lg mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded transition"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
