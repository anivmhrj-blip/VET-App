import ScrollableFeed from "react-scrollable-feed";
import { isLastMessage, isSameSender, isSameSenderMargin, isSameUser } from "./ChatLogis";
import { ChatState } from "../../context/chatProvider";
import { useToast } from "../../context/toastProvider";
import axios from "axios";
import { RiDeleteBin6Line } from "react-icons/ri";

const ScrollableChat = ({ messages, onMessageDelete }) => {
  const { user } = ChatState();
  const { showToast } = useToast();

  const handleDeleteMessage = async (messageId) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/message/${messageId}`, config);
      onMessageDelete(messageId);
      showToast("Message deleted successfully", "success");
    } catch (error) {
      showToast("Failed to delete message", "error");
    }
  };

  return (
    <div className="bg-gradient-to-b from-base-200 to-base-100 rounded-xl p-4 h-full">
      <ScrollableFeed>
        {messages && messages.map((m, i) => {
          const isMine = m.sender._id === user._id;
          return (
            <div className={`flex ${isMine ? 'justify-end' : 'justify-start'} mb-4`} key={m._id}>
              <div
                className={`flex flex-col max-w-[70%] ${isMine ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-sm font-medium ${isMine ? 'text-primary' : 'text-secondary'}`}>
                    {m.sender.name}
                  </span>
                  <time className="text-xs opacity-50">
                    {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </time>
                </div>
                <div className="relative group">
                  <div
                    className={`px-4 py-2 rounded-2xl shadow-sm ${
                      isMine
                        ? "bg-primary text-primary-content rounded-br-none"
                        : "bg-base-300 text-base-content rounded-bl-none"
                    }`}
                    style={{
                      fontSize: '0.95rem',
                      lineHeight: '1.4',
                      wordBreak: 'break-word',
                      whiteSpace: 'pre-wrap',
                      overflowWrap: 'break-word'
                    }}
                  >
                    {m.content}
                  </div>
                  {isMine && (
                    <button
                      onClick={() => handleDeleteMessage(m._id)}
                      className="absolute -top-2 -right-2 p-1 bg-error text-error-content rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:scale-110"
                    >
                      <RiDeleteBin6Line className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </ScrollableFeed>
    </div>
  );
};

export default ScrollableChat;