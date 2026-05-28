import { useState } from "react";
import SideBar from "../../components/SideBar"
import ChatBox from "../../components/chat/ChatBox";
// import UserSearch from "../../components/chat/UserSearch";
import Chats from "../../components/chat/chats";
import { ChatState } from "../../context/chatProvider"

const ChatsPage = () => {
  const { user } = ChatState();

  const [fetchAgain, setFetchAgain] = useState(false);

  return (
    <>
      <SideBar>
        <main className="w-full h-full flex">
          {/* {user && <Chats />} */}
          <Chats fetchAgain={fetchAgain} />
          {/* {user && <ChatBox />} */}
          <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
        </main>
      </SideBar>
    </>
  )
}

export default ChatsPage