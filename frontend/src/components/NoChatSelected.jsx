const NoChatSelected = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gray-900 p-16 text-center">
      <div className="w-20 h-20 rounded-full bg-purple-600/20 flex items-center justify-center mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-purple-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>
      <h3 className="text-white text-xl font-semibold mb-2">
        Welcome to ChatApp
      </h3>
      <p className="text-gray-400 max-w-sm">
        Select a conversation from the sidebar to start chatting
      </p>
    </div>
  );
};

export default NoChatSelected;