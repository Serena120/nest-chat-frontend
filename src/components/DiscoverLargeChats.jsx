import React, { useEffect, useState } from "react";
import { getAllLargeChats, joinLargechat, getLoggedInUser } from "../Api.jsx";
import { useNavigate, useParams } from "react-router-dom";

const DiscoverLargeChats = () => {
  const [largeChats, setLargeChats] = useState([]);
  const [joined, setJoined] = useState(false);
  const [loggedinUserId, setLoggedInUserId] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchLoggedInUser = async () => {
      const loggedInUser = await getLoggedInUser();
      const { userId } = loggedInUser;
      setLoggedInUserId(userId);
    };
    fetchLoggedInUser();
  }, []);

  useEffect(() => {
    const fetchLargeChats = async () => {
      const data = await getAllLargeChats();
      setLargeChats(data);
      console.log(data);
    };
    fetchLargeChats();
  }, []);

  const handleJoinLargeChat = async (chatId) => {
    try {
      const res = await joinLargechat(chatId);
      alert("large-chat joined!");
      navigate(`/chats/large-chat/${chatId}`);
    } catch (error) {
      console.log("error:", error);
    }
  };

  return (
    <div className="h-full w-full border border-gray-1 rounded-l-md bg-chat-bg text-white overflow-y-auto">
      <div className="p-4 w-full">
        <h2 className="text-xl font-semibold mb-4 text-gray-300">
          Discover Large Chats
        </h2>
        <div className="grid grid-cols-4 gap-2 items-center">
          {largeChats.map((largechat) => {
            const alreadyJoined = largechat.users.find(
              (user) => user.userId === loggedinUserId
            );

            return (
              <div
                key={largechat._id}
                className="flex flex-col justify-between gap-2 bg-gray-1 border-gray-1 text-sidebar-icons rounded-md px-4 py-4 text-[16px] transition-colors w-80"
              >
                <p className="font-medium">{largechat.chatName}</p>
                {alreadyJoined ? (
                  <p
                    className="border border-discord-blue bg-gray-1 px-4 py-1 text-gray-300 w-fit rounded-md cursor-pointer"
                    onClick={() => alert("you've already a part of this chat")}
                  >
                    joined
                  </p>
                ) : (
                  <button
                    onClick={() => {
                      handleJoinLargeChat(largechat._id);
                    }}
                    className="bg-discord-blue px-4 py-1 rounded-sm w-fit hover:bg-indigo-900 cursor-pointer"
                  >
                    Join
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DiscoverLargeChats;
