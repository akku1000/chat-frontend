import React, { useState } from "react";
import { Spinner } from "@chakra-ui/react";
import {
  Field,
  Fieldset,
  For,
  Input,
  Box,
  Button,
  CloseButton,
  Dialog,
  DialogFooter,
  Popover,
  Portal,
  Text,
} from "@chakra-ui/react";
import { ChatState } from "../../Context/ChatProvider";
import UserBadgeItem from "../UserAvatar/UserBadgeItem";
import UserListItem from "../UserAvatar/UserListItem";
import axios from "axios";
const UpdateGroupChatModal = ({ fetchAgain, setFetchAgain,fetchMessages }) => {
  const [groupChatName, setGroupChatName] = useState();
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const { selectedChat, setSelectedChat, user } = ChatState();
  const { renameloading, setRenameLoading } = useState(false);

  const handleRename = async () => {
    if (!groupChatName) return;

    try {
      //   setRenameLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.put(
        `/api/chats/rename`,
        {
          chatId: selectedChat._id,
          chatName: groupChatName,
        },
        config
      );

      //   console.log(data._id);
      // setSelectedChat("");
      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      //  setRenameLoading(false);
    } catch (error) {
      //   toast({
      //     title: "Error Occured!",
      //     description: error.response.data.message,
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //     position: "bottom",
      //   });
      console.log("error in hrename ugchatmodal");
      setRenameLoading(false);
    }
    setGroupChatName("");
  };
  const handleRemove = async (user1) => {
    if (selectedChat.groupAdmin._id !== user._id && user1._id !== user._id) {
    //   toast({
    //     title: "Only admins can remove someone!",
    //     status: "error",
    //     duration: 5000,
    //     isClosable: true,
    //     position: "bottom",
    //   });
    console.log("Only admins can remove someone!")
      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.put(
        `/api/chats/groupremove`,
        {
          chatId: selectedChat._id,
          userId: user1._id,
        },
        config
      );

      user1._id === user._id ? setSelectedChat() : setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      fetchMessages();
      setLoading(false);
    } catch (error) {
    //   toast({
    //     title: "Error Occured!",
    //     description: error.response.data.message,
    //     status: "error",
    //     duration: 5000,
    //     isClosable: true,
    //     position: "bottom",
    //   });
   console.log("rror Occured in remove")
      setLoading(false);
    }
    setGroupChatName("");
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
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
      // console.log(data);
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      //   toast({
      //     title: "Error Occured!",
      //     description: "Failed to Load the Search Results",
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //     position: "bottom-left",
      //   });
      console.log("error in hsearch ugchatmodal");
      setLoading(false);
    }
  };

  const handleAddUser = async (user1) => {
    if (selectedChat.users.find((u) => u._id === user1._id)) {
      //   toast({
      //     title: "User Already in group!",
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //     position: "bottom",
      //   });
      console.log("user already in group");
      return;
    }

    if (selectedChat.groupAdmin._id !== user._id) {
      //   toast({
      //     title: "Only admins can add someone!",
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //     position: "bottom",
      //   });
      console.log("only admin can add");

      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.put(
        `/api/chats/groupadd`,
        {
          chatId: selectedChat._id,
          userId: user1._id,
        },
        config
      );

      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      setLoading(false);
    } catch (error) {
      //   toast({
      //     title: "Error Occured!",
      //     description: error.response.data.message,
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //     position: "bottom",
      //   });
      console.log("Error Occured in adduser");
      setLoading(false);
    }
    setGroupChatName("");
  };
  return (
    <div>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button variant="outline">Icon</Button>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger asChild>
                <CloseButton />
              </Dialog.CloseTrigger>
              <Dialog.Header>
                <Dialog.Title>{selectedChat.chatName}</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body d="flex" flexDir="column" alignItems="center">
                <Box w="100%" d="flex" flexWrap="wrap" pb={3}>
                  {selectedChat.users.map((u) => (
                    <UserBadgeItem
                      key={u._id}
                      user={u}
                      admin={selectedChat.groupAdmin}
                      handleFunction={() => handleRemove(u)}
                    />
                  ))}
                </Box>

                <Fieldset.Root size="sm" maxW="md">
                  <Fieldset.Content>
                    <Field.Root display="flex" flexDir="row">
                      {/* <Field.Label>Email address</Field.Label> */}
                      <Input
                        placeholder="Chat Name"
                        mr={2}
                        value={groupChatName}
                        onChange={(e) => setGroupChatName(e.target.value)}
                      />
                      <Button
                        variant="solid"
                        colorScheme="teal"
                        ml={1}
                        isLoading={renameloading}
                        onClick={handleRename}
                      >
                        Update
                      </Button>
                    </Field.Root>

                    <Field.Root>
                      {/* <Field.Label>Email address</Field.Label> */}
                      <Input
                        placeholder="Add Users to group"
                        mr={2}
                        onChange={(e) => handleSearch(e.target.value)}
                      />
                    </Field.Root>
                  </Fieldset.Content>
                </Fieldset.Root>

                {loading ? (
                  <Spinner color="teal.500" size="sm" />
                ) : (
                  searchResult?.map((user) => (
                    <UserListItem
                      key={user._id}
                      user={user}
                      handleFunction={() => handleAddUser(user)}
                    />
                  ))
                )}
              </Dialog.Body>
              <DialogFooter>
                <Button
                  variant="solid"
                  onClick={() => handleRemove(user)}
                  colorScheme="red"
                >
                  Leave Group
                </Button>
              </DialogFooter>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  );
};

export default UpdateGroupChatModal;
