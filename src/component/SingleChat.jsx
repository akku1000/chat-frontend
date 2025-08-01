import React, { useEffect } from 'react'
import { useState } from 'react';
import { Spinner ,Field,
  Fieldset,
  For,
  Input} from "@chakra-ui/react"
import { ChatState } from '../Context/ChatProvider';
import { Box,Text } from '@chakra-ui/react';
import { getSender,getSenderFull } from '../config/ChatLogics';
import ProfileModal from './miscellaneous/ProfileModal';
import UpdateGroupChatModal from './miscellaneous/UpdateGroupChatModal';
import { IconButton } from "@chakra-ui/react"
import { LuSearch } from "react-icons/lu"
import axios from 'axios';
import "./style.css"
import ScrollableChat from './ScrollableChat';
import io from "socket.io-client";
import Lottie from "react-lottie"
import animationData from "../animation/typing.json"

const ENDPOINT="http://localhost:5000";

var socket,selectedChatCompare;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {

 const [messages, setMessages] = useState([]);
 const [loading, setLoading] = useState(false);
 const [newMessage, setNewMessage] = useState("");
 const [socketConnected, setSocketConnected] = useState(false);
const { selectedChat, setSelectedChat, user,notification, setNotification} = ChatState();
 const [typing, setTyping] = useState(false);
  const [istyping, setIsTyping] = useState(false);
  
const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

const fetchMessages = async () => {
    if (!selectedChat) return;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      setLoading(true);

      const { data } = await axios.get(
        `/api/message/${selectedChat._id}`,
        config
      );
      // console.log(data);
      setMessages(data);
      setLoading(false);

      socket.emit("join chat", selectedChat._id);
    } catch (error) {
      // toast({
      //   title: "Error Occured!",
      //   description: "Failed to Load the Messages",
      //   status: "error",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom",
      // });
      console.log(error)
    }
  };

   useEffect(() => {
    socket = io(ENDPOINT);
    socket.emit("setup", user);
    socket.on("connected", () => setSocketConnected(true));
    socket.on("typing", () => setIsTyping(true));
    socket.on("stop typing", () => setIsTyping(false));

    // eslint-disable-next-line
  }, []);


  useEffect(() => {
     fetchMessages();
      selectedChatCompare = selectedChat;
  }, [selectedChat])
  
  console.log(notification,"-----------")
   useEffect(() => {
    socket.on("message recieved", (newMessageRecieved) => {
      if (
        !selectedChatCompare || // if chat is not selected or doesn't match current chat
        selectedChatCompare._id !== newMessageRecieved.chat._id
      ) {
        if (!notification.includes(newMessageRecieved)) {
          setNotification([newMessageRecieved, ...notification]);
          setFetchAgain(!fetchAgain);
        }
      } else {
        setMessages([...messages, newMessageRecieved]);
      }
    });
  });
  
const typingHandler=(e)=>{
  setNewMessage(e.target.value);
  if (!socketConnected) return;

    if (!typing) {
      setTyping(true);
      socket.emit("typing", selectedChat._id);
    }
    let lastTypingTime = new Date().getTime();
    var timerLength = 3000;
    setTimeout(() => {
      var timeNow = new Date().getTime();
      var timeDiff = timeNow - lastTypingTime;
      if (timeDiff >= timerLength && typing) {
        socket.emit("stop typing", selectedChat._id);
        setTyping(false);
      }
    }, timerLength);
}

const sendMessage=async(event)=>{
   if (event.key === "Enter" && newMessage) {
      socket.emit("stop typing", selectedChat._id);
      try {
        const config = {
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        };
        setNewMessage("");
        const { data } = await axios.post(
          "/api/message",
          {
            content: newMessage,
            chatId: selectedChat._id,
          },
          config
        );
        // console.log(data)
        socket.emit("new message", data);
        setMessages([...messages, data]);
      } catch (error) {
        // toast({
        //   title: "Error Occured!",
        //   description: "Failed to send the Message",
        //   status: "error",
        //   duration: 5000,
        //   isClosable: true,
        //   position: "bottom",
        // });
        console.log("error in send mess")
      }
    }
}

  return (
    <div>
    {/* <Box height="10" bg="cyan"> */}
       {selectedChat?(
        <>
        <Text  fontSize={{ base: "28px", md: "30px" }}
            pb={3}
            px={2}
            w="100%"
            fontFamily="Work sans"
            display="flex"
            justifyContent={{ base: "space-between" }}
            alignItems="center"
            color="black">
 

             <IconButton aria-label="Search database"
              display={{ base: "flex", md: "none" }}
              onClick={() => setSelectedChat("")}>
             <LuSearch />
            </IconButton>

           {
              !selectedChat.isGroupChat ? (
                <>
                  {getSender(user, selectedChat.users)}
                  {/* <ProfileModal
                    user={getSenderFull(user, selectedChat.users)}
                  /> */}
                </>
              ) : (
                <>
                   { selectedChat.chatName?.toUpperCase()}
                  <UpdateGroupChatModal
                    fetchAgain={fetchAgain}
                    setFetchAgain={setFetchAgain}
                    fetchMessages={fetchMessages}
                  />
         
                </>
              )}
        </Text>

        <Box
            display="flex"
            flexDir="column"
            justifyContent="flex-end"
            p={3}
            w="100%"
            bg="black"
            h="100%"
            borderRadius="lg"
            overflowY="hidden">
              
            {loading ? (
              <Spinner size="xl" />
            ) : (
              <div className="messages">
                <ScrollableChat messages={messages} />
              </div>
            )}

       <Fieldset.Root size="lg" maxW="md">
        <Field.Root onKeyDown={sendMessage}>
           {istyping ? (
                <div>
                 <Lottie
                    options={defaultOptions}
                    // height={50}
                    width={70}
                    style={{ marginBottom: 15, marginLeft: 0 }}
                  /> 
                </div>
              ) : (
                <></>
              )}
          <Input variant="outline"  value={newMessage} placeholder="Enter a message" onChange={typingHandler} />
        </Field.Root>
    </Fieldset.Root>
        </Box>
 
        </>
    ):( <Box display="flex" alignItems="center" justifycontent="center" h="100%" w="100%">
          <Text fontSize="3xl" pb={3} fontFamily="Work sans" color="black"  marginTop="30vh">
            Click on a user to start chatting
          </Text>
        </Box>)
        }
    {/* </Box> */}
   
        
        
    </div>
  )
}

export default SingleChat