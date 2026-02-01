import axios from "axios";

const config = { headers: { authorization: localStorage.getItem("jwtoken") } };

//get loggedin user
export const getLoggedInUser = async () => {
  const response = await axios.get(
    "http://localhost:3000/users/curr-user",
    config
  );
  const data = response.data.userData;
  return data;
};

//search User
export const searchUsername = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await axios.get(
    `http://localhost:3000/users?${params}`,
    config
  );
  const data = response.data.data;
  return data;
};

//get chatlist
// http://localhost:3000/chat-list
export const getChatList = async () => {
  const response = await axios.get(
    "http://localhost:3000/chat/private/chat-list",
    config
  );
  const data = response.data;
  return data;
};

//getmessages
export const getMessages = async (chatId) => {
  const response = await axios.get(
    `http://localhost:3000/message/${chatId}`,
    config
  );
  const data = response.data;
  return data;
};

//get largechat messages:

export const getLargeChatMessages = async (chatId) => {
  const response = await axios.get(
    `http://localhost:3000/message/${chatId}/large-chats`,
    config
  );

  const data = response.data;
  return data;
};

//get one-on-one chat
export const getChat = async (receiverId) => {
  const response = await axios.get(
    `http://localhost:3000/chat/private/${receiverId}`,
    config
  );

  const data = response.data;
  return data;
};

//get group
// http://localhost:3000/chats/group/682accc7ab71d55fe801eefd
export const getGroupChat = async (chatId) => {
  const response = await axios.get(
    `http://localhost:3000/chat/group/${chatId}`,
    config
  );

  const data = response.data;
  return data;
};

//get largechat
// http://localhost:3000/chats/large-chat/682ace48ab71d55fe801ef05
export const getLargeChat = async (chatId) => {
  const response = await axios.get(
    `http://localhost:3000/chat/large-chat/${chatId}`,
    config
  );

  const data = response.data;
  return data;
};

//get largechats (discover largechats)
export const getAllLargeChats = async () => {
  const response = await axios.get(
    `http://localhost:3000/chat/large-chat/all`,
    config
  );
  const data = response.data.largeChats;
  return data;
};

//join largechat
export const joinLargechat = async (chatId) => {
  const response = await axios.post(
    `http://localhost:3000/chat/large-chat/${chatId}/join`,
    {},
    {
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("jwtoken"),
      },
    }
  );
  const data = response.data;
  return data;
};

//leave largechat
export const leaveLargechat = async (chatId) => {
  const response = await axios.post(
    `http://localhost:3000/chat/large-chat/${chatId}/leave`,
    {},
    {
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("jwtoken"),
      },
    }
  );
  const data = response.data;
  return data;
};
