import { IoSend } from "react-icons/io5";
import { RiLoader2Fill } from "react-icons/ri";

const GroupChat = ({
  groupData,
  messages,
  messageInput,
  setMessageInput,
  handleMessage,
  loggedInUserData,
  bottomRef,
  loading,
}) => {
  return (
    <div className="w-full h-full bg-chat-bg flex flex-col text-white">
      <div
        className={`border-b border-gray-1 font-roboto flex items-center h-12.5`}
      >
        <div
          className={` ${
            loading
              ? "text-gray-1"
              : "text-white cursor-pointer flex justify-between items-center text-[16.5px] px-3 p-2 w-full"
          }`}
        >
          <p>{loading ? "..." : groupData.chatName}</p>
        </div>
      </div>
      <div
        className={`scroll-bar p-2 ${
          loading ? "text-gray-1" : "flex flex-col gap-2"
        }`}
      >
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <RiLoader2Fill className="size-8" />
          </div>
        ) : messages && messages.length > 0 ? (
          <>
            {messages.map((message) => (
              <div
                key={message._id}
                className={`flex flex-col w-full ${
                  message.senderId === loggedInUserData.userId
                    ? "items-end"
                    : ""
                }`}
              >
                <p className="text-[12px] font-semibold px-0.5 text-gray-300">
                  {message.senderUsername}
                </p>
                <p
                  className={`w-fit rounded-sm text-[16px] px-2.5 py-1.5 ${
                    message.senderId === loggedInUserData.userId
                      ? "bg-discord-blue"
                      : "bg-gray-1 text-gray-50"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}

            <div ref={bottomRef}></div>
          </>
        ) : (
          <p>no messages</p>
        )}
      </div>
      <form method="post" onSubmit={handleMessage}>
        <div className="bg-text-box-bg h-12 flex m-4 rounded-md px-3 items-center justify-between">
          <input
            type="text"
            placeholder="Message"
            value={messageInput}
            onChange={(e) => {
              setMessageInput(e.target.value);
            }}
            className="p-2 bg-text-box-bg rounded-md text-[17px] font-grotesk outline-none w-full"
          />
          <button type="submit">
            <IoSend className="size-6 cursor-pointer mr-2 text-sidebar-icons" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default GroupChat;
