import React, { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { getChatList, searchUsername } from "../Api.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateGroupModal = ({ isOpen, onClose }) => {
  const [groupName, setGroupName] = useState("");
  const [loggedInUser, setLoggedInUser] = useState();

  //for searching and selecting users to add them to the grou[]
  const [searchUser, setSearchUser] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const searchUsers = async () => {
      if (!searchUser.trim()) {
        setSearchResults([]);
        return;
      }

      const filters = { username: searchUser };
      const users = await searchUsername(filters);
      setSearchResults(users);
    };

    const delayDebounce = setTimeout(() => {
      searchUsers();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchUser]);

  const handleCreateGroup = async (e) => {
    // {
    //   "name":"STQA Project Discussion",
    //   "users": [{"userId":"68270ef7f7e85cfeaf93db8a","username":"Naruto"},
    //   {"userId":"6826fad0c634d1f193b251a0","username":"Serena"}]
    // }

    e.preventDefault();
    console.log("creating group");

    if (!groupName || selectedUsers.length === 0) {
      alert("Group name and users are required");
      return;
    }

    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          authorization: localStorage.getItem("jwtoken"),
        },
      };

      const groupData = {
        chatName: groupName,
        users: selectedUsers.map(({ userId, username }) => ({
          userId,
          username,
        })),
      };
      // console.log(
      //   "selectedUsers:",
      //   selectedUsers.map(({ userId, username }) => ({ userId, username }))
      // );

      const res = await axios.post(
        "http://localhost:3000/chat/group/create",
        groupData,
        config
      );

      if (res.status === 201) {
        console.log("group created successfully!");
        onClose();
        navigate("/chats/group");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!isOpen) return null;
  return (
    <div className="fixed text-white w-100 h-100 m-auto inset-0 bg-discord-bg shadow-sm border border-gray-400  shadow-gray-1 rounded-sm bg-opacity-50 flex flex-col py-2 z-50">
      <div className="flex border-b border-gray-1 justify-between pr-2">
        <p className="text-[20px] p-1.5 px-3">create new group</p>
        <button
          onClick={onClose}
          className=" text-white text-lg cursor-pointer"
        >
          <IoClose className="size-6" />
        </button>
      </div>

      <form
        className="flex flex-col mx-4 mt-3 gap-2"
        onSubmit={handleCreateGroup}
      >
        <input
          type="text"
          placeholder="group name"
          value={groupName}
          className="outline-1 outline-gray-text rounded-sm p-2 focus:outline-discord-blue"
          onChange={(e) => setGroupName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search users"
          value={searchUser}
          className="outline-1 outline-gray-text rounded-sm p-2 focus:outline-discord-blue"
          onChange={(e) => setSearchUser(e.target.value)}
        />

        <div className="text-white h-fit ">
          {searchResults.length > 0 && (
            <ul className="bg-gray-700 text-white rounded max-h-32 overflow-y-auto text-sm">
              {searchResults.map((user) => (
                <li
                  key={user._id}
                  onClick={() => {
                    if (!selectedUsers.find((u) => u.userId === user._id)) {
                      setSelectedUsers((prev) => [
                        ...prev,
                        { userId: user._id, username: user.username },
                      ]);
                    }
                    setSearchUser("");
                    setSearchResults([]);
                  }}
                  className="p-2 hover:bg-discord-blue cursor-pointer"
                >
                  {user.username}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap gap-2 text-white">
          {selectedUsers.map((user) => (
            <span className="bg-discord-blue px-2 py-1 rounded-full text-sm flex items-center gap-1">
              {user.username}
              <IoClose
                className="cursor-pointer"
                onClick={() => {
                  setSelectedUsers((prev) =>
                    prev.filter((u) => u.userId !== user.userId)
                  );
                }}
              />
            </span>
          ))}
        </div>

        <button
          type="submit"
          className="bg-discord-blue px-2 py-1.5 rounded-md w-fit cursor-pointer"
        >
          Create group
        </button>
      </form>
    </div>
  );
};

export default CreateGroupModal;
