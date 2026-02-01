import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Home from "./components/Home";
import ChatScreen from "./components/Chat/ChatScreen";
import AddFriend from "./components/AddFriend";
import { io } from "socket.io-client";
import DiscoverLargeChats from "./components/DiscoverLargeChats";
import ChatList from "./components/Chat/ChatList";

function App() {
  const rawtoken = localStorage.getItem("jwtoken");
  const token = rawtoken?.slice(7);

  const socket = io("http://localhost:3000", {
    withCredentials: true,
    auth: { token },
  });

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Home socket={socket} />}>
            {/* Default redirect to private chats */}
            <Route index element={<Navigate to="chats/private" replace />} />
            {/* Chat type routes (private/group) */}
            <Route path="chats/:chatType">
              <Route
                index
                element={
                  <div className="flex h-full justify-center items-center text-gray-500 text-[20px] bg-chat-bg font-grotesk">
                    hey! select a chat to start
                  </div>
                }
              />
              <Route
                path=":receiverId"
                element={<ChatScreen socket={socket} />}
              />
              <Route path="add-friend" element={<AddFriend />} />
            </Route>

            <Route path="discover">
              <Route path="large-chats" element={<DiscoverLargeChats />} />
            </Route>

            {/* <Route
              path="discover/large-chats"
              element={<DiscoverLargeChats />}
            /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
