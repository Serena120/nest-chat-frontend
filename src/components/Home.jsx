import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { Outlet } from "react-router-dom";

// chat components
import ChatList from "./Chat/ChatList";
import ChatScreen from "./Chat/ChatScreen";
import ChatSideBar from "./Chat/ChatSideBar";

const Home = ({ socket }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const showChatList = location.pathname.startsWith("/chats/");

  useEffect(() => {
    const loggedIn = localStorage.getItem("jwtoken");
    if (!loggedIn) {
      navigate("/login");
      return;
    }
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col bg-discord-bg">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <ChatSideBar />

        {showChatList && (
          <div className="w-80 h-full overflow-y-auto border-t border-l border-gray-1 rounded-l-md">
            <ChatList socket={socket} />
          </div>
        )}

        <div
          className={`h-full overflow-y-auto border-t border-gray-1 ${
            showChatList ? "flex-1" : "w-full"
          }`}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
