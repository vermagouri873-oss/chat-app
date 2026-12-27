import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";

const Sidebar = () => {
  const { users, getUsers, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUsersLoading) {
    return (
      <div className="w-20 lg:w-72 border-r border-gray-700 flex flex-col items-center pt-6">
        <span className="text-gray-400 text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-gray-700 flex flex-col bg-gray-900">
      <div className="border-b border-gray-700 p-4 hidden lg:block">
        <h2 className="text-white font-semibold text-lg">Chats</h2>
      </div>

      <div className="overflow-y-auto flex-1 py-2">
        {users.map((user) => {
          const isOnline = onlineUsers?.includes(user._id);
          const isSelected = selectedUser?._id === user._id;

          return (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition hover:bg-gray-800 ${
                isSelected ? "bg-gray-800" : ""
              }`}
            >
              <div className="relative shrink-0">
                <img
                  src={user.profilePic || "/avatar-placeholder.png"}
                  alt={user.username}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-700"
                />
                {isOnline && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-gray-900" />
                )}
              </div>

              <div className="hidden lg:block text-left min-w-0">
                <p className="text-white font-medium truncate">{user.username}</p>
                <p className={`text-xs ${isOnline ? "text-green-400" : "text-gray-500"}`}>
                  {isOnline ? "Online" : "Offline"}
                </p>
              </div>
            </button>
          );
        })}

        {users.length === 0 && (
          <p className="text-gray-500 text-center text-sm mt-4 hidden lg:block">
            No users found
          </p>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;