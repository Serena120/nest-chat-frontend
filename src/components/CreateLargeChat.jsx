import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateLargeChat = ({ isOpen, onClose }) => {
  const [largeChatName, setLargeChatName] = useState("");

  const navigate = useNavigate();

  const handleCreateLargeChat = async (e) => {
    e.preventDefault();
    console.log("creating largechat");

    if (!largeChatName) {
      alert("largechat name required");
      return;
    }
    const config = {
      headers: {
        "Content-Type": "application/json",
        authorization: localStorage.getItem("jwtoken"),
      },
    };
    const largeChatData = {
      chatName: largeChatName,
    };
    const res = await axios.post(
      "http://localhost:3000/chat/large-chat/create",
      largeChatData,
      config
    );
    if (res.status === 201) {
      alert("largechat created successfully!");
      onClose();
      navigate("/chats/large-chat");
    }
  };

  if (!isOpen) return null;
  return (
    <div className="text-white m-2 mb-3 bg-discord-bg shadow-sm shadow-gray-1 rounded-sm bg-opacity-50 flex flex-col py-2">
      <form
        className="flex flex-col mx-2 gap-2"
        onSubmit={handleCreateLargeChat}
      >
        <input
          type="text"
          placeholder="largechat name"
          value={largeChatName}
          className="outline-1 outline-gray-1 rounded-[2px] p-2 focus:outline-discord-blue"
          onChange={(e) => setLargeChatName(e.target.value)}
        />

        <div className="flex gap-2 text-[14px] font-roboto">
          <button
            // onClick={handleCreateLargeChat}
            type="submit"
            className="bg-discord-blue h-8 px-2 py-1.5 rounded-[2px] w-fit cursor-pointer "
          >
            Create
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-discord-blue h-8 px-2 py-1.5 rounded-[2px] w-fit cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateLargeChat;
