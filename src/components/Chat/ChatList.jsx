import { useEffect, useState } from "react";
import "../../App.css";
import { getChatList } from "../../Api.jsx";
import { useNavigate, useParams } from "react-router-dom";
import CreateLargeChat from "../CreateLargeChat.jsx";

const ChatList = () => {
  const [chats, setChats] = useState([]);
  const [largeChatName, setLargeChatName] = useState("");
  const [loggedInUser, setLoggedInUser] = useState();
  const { chatType } = useParams();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const fetchChatList = async () => {
      const data = await getChatList();
      setChats(data.chats);
      setLoggedInUser(data.currUserId);
    };
    fetchChatList();
  }, []);

  const Chats = chats.filter((chat) => chat.chatType === chatType);

  return (
    <div className="text-gray-text">
      {chatType === "private" ? (
        <div
          className="border-b border-gray-1 font-roboto"
          onClick={() => {
            navigate(`chats/${chatType}/add-friend`);
          }}
        >
          <p className="bg-discord-blue border-gray-1 text-white rounded-md cursor-pointer flex justify-center items-center p-1.5 text-[14px] m-2">
            start a new conversation
          </p>
        </div>
      ) : chatType === "group" ? (
        <></>
      ) : (
        // <div
        //   className="border-b border-gray-1 font-roboto"
        //   // onClick={handleCreateLargeChat}
        // >
        //   <p className="bg-discord-blue border-gray-1 text-white rounded-md cursor-pointer flex justify-center items-center p-1.5 text-[14px] m-2">
        //     create new group
        //   </p>
        // </div>
        <>
          <div
            className="border-b border-gray-1 font-roboto"
            onClick={openModal}
          >
            <p className="bg-discord-blue border-gray-1 text-white rounded-md cursor-pointer flex justify-center items-center p-1.5 text-[14px] m-2">
              create new largechat
            </p>
          </div>
          <CreateLargeChat isOpen={isModalOpen} onClose={closeModal} />
        </>
      )}

      <div className="">
        {Chats.map((chat) => {
          const receiver =
            chatType === "private"
              ? chat.users.find((u) => u.userId !== loggedInUser)
              : null;

          return (
            <p
              key={chat._id}
              onClick={() =>
                chatType === "private"
                  ? navigate(`chats/${chatType}/${receiver.userId}`)
                  : navigate(`chats/${chatType}/${chat._id}`)
              }
              className="bg-gray-1 border-gray-1 text-sidebar-icons font-medium rounded-md cursor-pointer flex items-center py-3 px-4 text-[16px]  m-2"
            >
              {chatType === "private" ? receiver.username : chat.chatName}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default ChatList;
