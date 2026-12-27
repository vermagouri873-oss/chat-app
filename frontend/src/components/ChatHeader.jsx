import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  const isOnline = onlineUsers?.includes(selectedUser?._id);

  return (
    <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3 bg-gray-900">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={selectedUser?.profilePic || "/avatar-placeholder.png"}
            alt={selectedUser?.username}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-700"
          />
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-gray-900" />
          )}
        </div>
        <div>
          <p className="text-white font-medium">{selectedUser?.username}</p>
          <p className={`text-xs ${isOnline ? "text-green-400" : "text-gray-500"}`}>
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>

      <button
        onClick={() => setSelectedUser(null)}
        className="text-gray-400 hover:text-white transition"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default ChatHeader;