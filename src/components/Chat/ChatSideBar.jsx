import { FaCompass } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";
import { FaDiscord } from "react-icons/fa6";
import { HiRectangleGroup } from "react-icons/hi2";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaThLarge } from "react-icons/fa";
import CreateGroupModal from "../CreateGroupModal";

const ChatSideBar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isClose, setIsClose] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const getSelected = () => {
    if (location.pathname.includes("/chats/private")) return "discord";
    if (location.pathname.includes("/chats/group")) return "group";
    if (location.pathname.includes("/chats/large-chat")) return "large-chat";
    if (location.pathname.includes("/chats/create-group"))
      return "create-group";
    if (location.pathname.includes("/discover")) return "discover";
    return "";
  };

  const selectedIcon = getSelected();

  //css classses:
  const basicIcon = "size-6 bg-sidebar-icons-bg h-12.5 rounded-xl w-12.5";
  const selected = "size-6 bg-discord-blue h-12.5 rounded-xl w-12.5";

  return (
    <div className="w-25 min-w-25 max-w-25 h-full overflow-y-auto text-sidebar-icons flex flex-col gap-3 justify-start items-center px-1 flex-shrink-0">
      {/* direct messages */}
      <FaDiscord
        onClick={() => {
          navigate("/chats/private");
        }}
        className={`${
          selectedIcon === "discord" ? selected : basicIcon
        } hover:bg-discord-blue cursor-pointer p-2.5`}
      />
      {/* groups */}
      {/* list groups here */}
      <HiRectangleGroup
        onClick={() => {
          navigate(`/chats/group`);
        }}
        className={`${
          selectedIcon === "group" ? selected : basicIcon
        } hover:bg-discord-blue cursor-pointer p-3`}
      />

      {/* <FaThLarge /> */}
      <FaThLarge
        onClick={() => {
          navigate(`/chats/large-chat`);
        }}
        className={`${
          selectedIcon === "large-chat" ? selected : basicIcon
        } hover:bg-discord-blue cursor-pointer p-3`}
      />

      {/* create new group */}
      <IoMdAddCircle
        onClick={openModal}
        className={`${
          selectedIcon === "create-group" ? selected : basicIcon
        } hover:bg-discord-blue cursor-pointer p-3`}
      />

      <CreateGroupModal isOpen={isModalOpen} onClose={closeModal} />

      {/* discover large-chats to join */}
      <FaCompass
        onClick={() => {
          navigate("/discover/large-chats");
        }}
        className={`${
          selectedIcon === "discover" ? selected : basicIcon
        } hover:bg-discord-blue cursor-pointer p-3`}
      />
    </div>
  );
};

export default ChatSideBar;
