import { useEffect, useState, useCallback } from "react";
import { ChatState } from "../../context/chatProvider";
import axios from "axios";
import { useToast } from "../../context/toastProvider";
import { getSender } from "./ChatLogis";
import UserSearch from "./UserSearch";
import { useNavigate } from "react-router-dom";

const Chats = () => {
  const [loggedUser, setLoggedUser] = useState(null);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const { selectedChat, setSelectedChat, user } = ChatState();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fetchChats = useCallback(async () => {
    if (!user?.token) return;

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/chat`, config);
      setChats(data || []);
    } catch (error) {
      showToast("Error fetching chats!", "error");
      setChats([]);
    } finally {
      setLoading(false);
    }
  }, [user?.token, showToast]);

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      try {
        const parsedUser = JSON.parse(userInfo);
        if (parsedUser && parsedUser._id) {
          setLoggedUser(parsedUser);
        } else {
          throw new Error("Invalid user data");
        }
      } catch (error) {
        showToast("Error loading user info", "error");
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [navigate, showToast]);

  useEffect(() => {
    if (loggedUser?._id) {
      fetchChats();
    }
  }, [loggedUser, fetchChats]);

  if (!loggedUser) {
    return (
      <div className="flex items-center justify-center h-full">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  const renderChatName = (chat) => {
    if (!chat) return "Unknown Chat";
    if (chat.isGroupChat) return chat.chatName || "Unnamed Group";
    return getSender(loggedUser, chat.users);
  };

  const renderChatInitial = (chat) => {
    if (!chat) return "?";
    if (chat.isGroupChat) return (chat.chatName?.[0] || "G").toUpperCase();
    const name = getSender(loggedUser, chat.users);
    return (name?.[0] || "U").toUpperCase();
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="w-full px-4 pt-4 flex flex-col gap-2 rounded-md bg-base-100">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">My Chats</h1>
          <div className="flex justify-end mr-2">
            <UserSearch />
          </div>
        </div>
      </div>
      <div className="w-full mt-3 h-screen rounded-md bg-base-100 overflow-y-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : chats.length > 0 ? (
          <div className="overflow-y-auto h-full">
            {chats.map((chat) => (
              <div
                key={chat._id}
                onClick={() => setSelectedChat(chat)}
                className={`cursor-pointer p-2 hover:bg-base-200 ${selectedChat?._id === chat._id ? "bg-base-200" : ""}`}
                style={{ minHeight: '48px' }}
              >
                <div className="flex items-center gap-2">
                  <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content rounded-full w-8 h-8">
                      <span className="text-base">
                        {renderChatInitial(chat)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      {renderChatName(chat)}
                    </p>
                    {chat.latestMessage && (
                      <p className="text-xs truncate max-w-[140px]">
                        <b>{chat.latestMessage.sender?.name || "Unknown"} : </b>
                        {chat.latestMessage.content?.length > 40
                          ? chat.latestMessage.content.substring(0, 41) + "..."
                          : chat.latestMessage.content}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-lg">No chats found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chats;