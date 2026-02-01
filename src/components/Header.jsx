import { FaDiscord } from "react-icons/fa6";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const getHeaderContent = () => {
    if (location.pathname.includes("/chats/private")) {
      return { text: "direct messages" };
    }
    if (location.pathname.includes("/chats/group")) {
      return { text: "group chats" };
    }
    if (location.pathname.includes("/chats/large-chat")) {
      return { text: "large chats" };
    }
    if (location.pathname.includes("/discover")) {
      return { text: "discover" };
    }
    return { text: "direct messages" };
  };

  const { text } = getHeaderContent();

  return (
    <div className="w-full h-10 p-4 flex justify-center items-center font-semi-bold gap-1.5 text-gray-500">
      <FaDiscord className="size-5" />
      <p>{text}</p>
    </div>
  );
};

export default Header;
