import { Box } from "@chakra-ui/react";
import { useRef, useEffect } from "react";
import { ChatState } from "../context/ChatProvider"; // make sure this path is correct
import { isLastMessage, isSameSender, isSameSenderMargin, isSameUser } from "../config/ChatLogics";


const ScrollableChat = ({ messages }) => {
  const { user } = ChatState();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Box maxH="400px" overflowY="auto" px={3}>
      {messages &&
        messages.map((m, i) => (
          <div style={{ display: "flex" }} key={m._id}>
            {(isSameSender(messages, m, i, user._id) ||
              isLastMessage(messages, i, user._id)) && (
              <span>Avatar</span>
            )}
            <span
              style={{
                backgroundColor:
                  m.sender._id === user._id ? "#BEE3F8" : "#B9F5D0",
                marginLeft: isSameSenderMargin(messages, m, i, user._id),
                marginTop: isSameUser(messages, m, i, user._id) ? 3 : 10,
                borderRadius: "20px",
                padding: "5px 15px",
                maxWidth: "75%",
              }}
            >
              {m.content}
            </span>
          </div>
        ))}
      <div ref={bottomRef} />
    </Box>
  );
};

export default ScrollableChat;