import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import creteteScocketConnection from "../utils/socket-client";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useRef } from "react";
const Chat = () => {
  const { targetUserId } = useParams();
  const user = useSelector((store) => store.user.user);
  const { _id: userId, firstName, lastName } = user || {};
  const [newMessage, setNewMessage] = useState("");
  const [roomMessages, setRoomMessages] = useState([]);
  const bottomRef = useRef(null);
  const fetchMessages = async () => {
    try {
      const response = await axios.get(
        BASE_URL + "/api/chat" + "/" + targetUserId,
        {
          withCredentials: true,
        }
      );

      const chatMessages =
        response.data.messages.map((msg) => {
          const { text, senderId } = msg;
          const { firstName, lastName } = senderId;
          return { text, firstName, lastName };
        }) || [];
      setRoomMessages(chatMessages);
    } catch (err) {
      console.error(err);
    }
  };
  fetchMessages();
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [roomMessages]);

  const handleSendMessage = () => {
    const socket = creteteScocketConnection();
    socket.emit("sendMessage", {
      firstName,
      lastName,
      userId,
      targetUserId,
      text: newMessage,
    });
    setNewMessage("");
  };
  return (
    <div className="text-center mx-auto border border-gray-600 w-[45%] rounded-lg m-4">
      <div className="border-b border-gray-600 py-3">
        <h1 className="text-xl btn btn-primary px-10 rounded-lg">Chat</h1>
      </div>
      <div className="h-60 my-2 overflow-y-auto ">
        {roomMessages && (
          <>
            {roomMessages.map((msg, index) => {
              return (
                <div
                  key={index}
                  className={`chat chat-${
                    user.firstName === msg.firstName ? "end" : "start"
                  }`}
                >
                  <div className="chat-header">
                    {msg.firstName + msg.lastName}
                  </div>
                  <div className="chat-bubble">{msg.text}</div>
                  <div className="chat-footer opacity-50">Seen</div>
                </div>
              );
            })}
          </>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-gray-600 py-3 flex gap-2 px-3">
        <input
          value={newMessage}
          onChange={(e) => {
            setNewMessage(e.target.value);
          }}
          type="email"
          className="input input-bordered w-full rounded-lg"
        />
        <button
          className="btn btn-secondary rounded-lg"
          onClick={handleSendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
