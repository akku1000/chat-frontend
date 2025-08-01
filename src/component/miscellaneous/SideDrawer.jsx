import { Button, Text, Box } from "@chakra-ui/react";
import { Menu, Portal } from "@chakra-ui/react";
import { Avatar } from "@chakra-ui/react";
import { ChatState } from "../../Context/ChatProvider";
import ProfileModal from "./ProfileModal";
import React from "react";
import { useNavigate } from "react-router-dom";
import ChatLoading from "./ChatLoading"
import { useState } from "react";
import { Field,Input,useDisclosure,Fieldset } from "@chakra-ui/react";
import { Drawer, CloseButton } from "@chakra-ui/react";
import UserListItem from "../UserAvatar/UserListItem";
import axios from "axios";
//  import {
//   Drawer,
//   DrawerBody,
//   DrawerContent,
//   DrawerHeader,
//   DrawerOverlay,
// } from "@chakra-ui/modal";
const SideDrawer =() => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const { user,setSelectedChat ,chats,setChats,notification, setNotification} = ChatState();
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();


const handleSearch=async()=>{
    if (!search) {
      console.log("Enter name")
      return;
    }
 try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get(`/api/user?search=${search}`, config);
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      // toast({
      //   title: "Error Occured!",
      //   description: "Failed to Load the Search Results",
      //   status: "error",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom-left",
      // });
      console.log("error occur")
    }
  }

const accessChat=async(userId)=>{
     try {
      setLoadingChat(true);
      const config = {
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post(`/api/chats`, { userId }, config);

      if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
      setSelectedChat(data);
      setLoadingChat(false);
      onClose();
    } catch (error) {
      // toast({
      //   title: "Error fetching the chat",
      //   description: error.message,
      //   status: "error",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom-left",
      // });
      console.log("Error fetching the accesschat");
    }
 };

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  return (
    <div>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        bg="white"
        w="100%"
        p="5px 10px 5px 10px"
        borderWidth="5px"
      >
        {/* <Button variant="outline" size="sm" onClick={onOpen}>
          <Text display={{base:"none",md:"flex"}} px="4">
            Search User
          </Text>
         </Button> */}
        <Drawer.Root placement="left" onClose={onClose} isOpen={isOpen}>
          <Drawer.Trigger asChild>
            <Button variant="outline" size="sm">
              Search User
            </Button>
          </Drawer.Trigger>
          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner padding="4">
              <Drawer.Content rounded="md">
                <Drawer.Header>
                  <Drawer.Title>Search Users</Drawer.Title>
                </Drawer.Header>
                <Drawer.Body>
                  <Box display="flex" gap="2px">
                    <Fieldset.Root size="sm" maxW="md">
                      <Fieldset.Content>
                        <Field.Root>
                          {/* <Field.Label>Email address</Field.Label> */}
                          <Input
                            placeholder="Search by name or email"
                            mr={2}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                          />
                        </Field.Root>
                      </Fieldset.Content>
                    </Fieldset.Root>
                         <Button onClick={handleSearch}>Go</Button>
                  </Box>
            {loading ? (
              <ChatLoading />
               ) : (
                 searchResult?.map((user) => (
                <UserListItem
                  key={user._id}
                  user={user}
                  handleFunction={() => accessChat(user._id)}
                />
              ))
              )} 
              {/* {loadingChat && <Spinner/>} */}
                </Drawer.Body>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>

        <Text fontSize="2xl" color="black">
          Gos-si-ps
        </Text>
        {/* menu */}

        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button variant="outline" size="sm">
                 {!notification.length && "No New Messages"}
                {/* {notification.map(notif=>(
                    //  key={notif._id}
                  // onClick={() => {
                  //   setSelectedChat(notif.chat);
                  //   setNotification(notification.filter((n) => n !== notif));
                  // }}
                  // {notif.chat.isGroupChat
                  //   ? `New Message in ${notif.chat.chatName}`
                  //   : `New Message from ${getSender(user, notif.chat.users)}`}
                ))} */}
              </Button>
            </Menu.Trigger>
          </Menu.Root>

          <Menu.Root positioning={{ placement: "bottom-end" }}>
            <Menu.Trigger rounded="full" focusRing="mixed">
              <Avatar.Root size="sm">
                <Avatar.Fallback name={user.name} />
                {/* <Avatar.Image src="https://bit.ly/sage-adebayo" /> */}
              </Avatar.Root>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <ProfileModal user={user}>
                    <Menu.Item value="account">My Profile</Menu.Item>
                  </ProfileModal>
                  <Menu.Item value="logout" onClick={logoutHandler}>
                    Logout
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
        </div>
      </Box>

     
    </div>
  );
};

export default SideDrawer;
