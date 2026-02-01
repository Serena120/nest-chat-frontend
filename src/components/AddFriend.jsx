import React, { useEffect, useState } from "react";
import { getChat, searchUsername } from "../Api.jsx";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const AddFriend = () => {
  const [searchedUser, setSearchedUser] = useState("");
  const [users, setUsers] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const searchUsers = async () => {
      const filters = { username: searchedUser };
      const users = await searchUsername(filters);
      setUsers(users);
      console.log("users:", users?.[0]._id);
    };
    searchUsers();
  }, [searchedUser]);

  const handleAddFriend = async (userId) => {
    await getChat(userId);

    navigate(`/chats/private/${userId}`);
  };

  console.log("users:", users);

  return (
    <div className="text-white overflow-x-hidden border-l h-full border-l-gray-1 font-grotesk">
      <div className="border-b border-gray-1 pt-2 pl-3 pb-3">
        <p className="font-semibold text-[22px] text-shadow-gray-text">
          Add Friend
        </p>
        <p className="text-neutral-500">
          you can add friends with their username
        </p>

        <div className="w-full">
          <input
            type="text"
            placeholder="Search"
            name="username"
            value={searchedUser}
            onChange={(e) => setSearchedUser(e.target.value)}
            className="outline-0 focus:outline-discord-blue focus:outline-2 bg-gray-1 rounded-l-[4px]  cursor-text p-4 pl-3 my-2 w-full h-10"
            autoComplete="off"
          />
        </div>
      </div>

      <div className="flex flex-col rounded-sm w-full ">
        {searchedUser.trim() && users && users.length > 0 ? (
          users.map((user) => (
            <div
              key={user._id}
              onClick={() => handleAddFriend(user._id)}
              className="flex justify-between items-center border-y border-gray-1 hover:bg-gray-1 pl-3 pr-4 "
            >
              <p className="p-2">{user.username}</p>
              <div className="bg-discord-blue px-2 py-0.5 rounded-[2px] text-[14px] cursor-pointer">
                Add
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-[18px]"></p>
        )}
      </div>
    </div>
  );
};

export default AddFriend;
