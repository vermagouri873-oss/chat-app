import { useEffect, useRef, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import ChatHeader from "./ChatHeader";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    sendMessage,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();

  const [text, setText] = useState("");
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
      subscribeToMessages();
    }
    return () => unsubscribeFromMessages();
  }, [selectedUser?._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await sendMessage({ text: text.trim() });
    setText("");
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {isMessagesLoading ? (
          <p className="text-gray-500 text-center mt-10">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No messages yet. Say hello! 👋</p>
        ) : (
          messages.map((message) => {
            const isOwnMessage = message.senderId === authUser?._id;
            return (
              <div key={message._id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${isOwnMessage ? "bg-purple-600 text-white rounded-br-sm" : "bg-gray-700 text-white rounded-bl-sm"}`}>
                  <p className="text-sm break-words">{message.text}</p>
                  <p className="text-[10px] opacity-60 mt-1 text-right">
                    {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messageEndRef} />
      </div>

      <form onSubmit={handleSend} className="border-t border-gray-700 p-3 flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button type="submit" disabled={!text.trim()} className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white rounded-full p-2.5 transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatContainer;