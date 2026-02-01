import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getChat,
  getGroupChat,
  getMessages,
  getLoggedInUser,
  leaveLargechat,
  getLargeChatMessages,
} from "../../Api.jsx";

import PrivateChat from "./PrivateChat.jsx";
import GroupChat from "./GroupChat.jsx";
import LargeChat from "./LargeChat.jsx";

const ChatScreen = ({ socket }) => {
  const { chatType, receiverId } = useParams();
  const navigate = useNavigate();
  const [chatId, setChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  const [groupData, setGroupData] = useState({
    chatId: "",
    chatName: "",
    admin: "",
    // invites: [],
    users: [],
  });

  const [loggedInUserData, setLoggedInUserData] = useState({
    userId: "",
    username: "",
    email: "",
  });

  const [messageInput, setMessageInput] = useState("");

  //loggedIn user's details
  useEffect(() => {
    const fetchLoggedInUser = async () => {
      const loggedInUser = await getLoggedInUser();
      const { userId, username, email } = loggedInUser;
      setLoggedInUserData({
        userId,
        username,
        email,
      });
    };

    fetchLoggedInUser();
  }, []);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  //receive messages:
  useEffect(() => {
    const handleNewMessage = (data) => {
      console.log("message:", data.message.data);
      setMessages((prev) => [...prev, data.message.data]);
    };
    socket.on("received-message", handleNewMessage);

    return () => {
      socket.off("received-message", handleNewMessage);
    };
  }, [socket]);

  //fetching chats here
  useEffect(() => {
    const fetchChat = async () => {
      setChatId(null);
      setMessages([]);
      setLoading(true);

      try {
        if (chatType === "private") {
          const chatData = await getChat(receiverId);

          setChatId(chatData._id);

          const receiverData = chatData.users.find(
            (u) => u.userId === receiverId
          );

          if (receiverData) {
            setUserId(receiverData.userId);
            setUsername(receiverData.username);
          }

          //join room
          socket.emit("join-room", { chatId: chatData._id });
        } else {
          const groupData = await getGroupChat(receiverId);

          setChatId(groupData.group._id);

          setGroupData({
            chatId: groupData.group._id,
            chatName: groupData.group.chatName,
            admin: groupData.group.admin,
            // invites: groupData.invites,
            users: groupData.group.users,
          });

          socket.emit("join-room", { chatId: groupData.group._id });
        }
      } catch (error) {
        console.log("error fetching chat/group");
      } finally {
        setLoading(false);
      }
    };
    fetchChat();
  }, [receiverId, chatType]);

  useEffect(() => {
    setMessages([]);
    if (!chatId) return;

    const fetchMessages = async () => {
      try {
        let data;
        if (chatType === "large-chat") {
          data = await getLargeChatMessages(chatId);
          console.log("largechatdata:", data);
        } else {
          data = await getMessages(chatId);
        }

        if (data && data.messages) {
          setMessages(data.messages);
        }
      } catch (error) {
        console.log("error fetching messages");
      }
    };
    fetchMessages();
  }, [chatId, chatType]);

  const handleMessage = (e) => {
    e.preventDefault();

    if (messageInput === null || undefined)
      return console.log("message cannot be empty");
    socket.emit("send-message", { chatId, content: messageInput });
    setMessageInput("");
  };

  const handleLeaveChat = async (chatId) => {
    try {
      await leaveLargechat(chatId);
      alert("large-chat left!");
      navigate(`/chats/large-chat`);
    } catch (error) {
      console.log("error:", error);
    }
  };

  if (chatType === "private") {
    return (
      <PrivateChat
        socket={socket}
        chatId={chatId}
        username={username}
        messages={messages}
        messageInput={messageInput}
        setMessageInput={setMessageInput}
        handleMessage={handleMessage}
        loggedInUserData={loggedInUserData}
        bottomRef={bottomRef}
        loading={loading}
      />
    );
  } else if (chatType === "group") {
    return (
      <GroupChat
        socket={socket}
        chatId={chatId}
        groupData={groupData}
        messages={messages}
        messageInput={messageInput}
        setMessageInput={setMessageInput}
        handleMessage={handleMessage}
        loggedInUserData={loggedInUserData}
        bottomRef={bottomRef}
        loading={loading}
      />
    );
  } else if (chatType === "large-chat") {
    return (
      <LargeChat
        socket={socket}
        chatId={chatId}
        groupData={groupData}
        messages={messages}
        setMessages={setMessages}
        messageInput={messageInput}
        setMessageInput={setMessageInput}
        handleMessage={handleMessage}
        loggedInUserData={loggedInUserData}
        bottomRef={bottomRef}
        loading={loading}
        handleLeaveChat={handleLeaveChat}
      />
    );
  } else {
    return <p>invalid chat type</p>;
  }
};

export default ChatScreen;
