import React, { useState } from 'react'
import { useDisclosure,Button, Portal,Box } from '@chakra-ui/react'
// import {
//   Modal,
//   ModalOverlay,
//   ModalContent,
//   ModalHeader,
//   ModalFooter,
//   ModalBody,
//   ModalCloseButton,
// } from '@chakra-ui/modal'
import { Drawer, Field,
  Fieldset,
  Input,} from '@chakra-ui/react'
import { ChatState } from '../../Context/ChatProvider';
import axios from 'axios';
import UserListItem from '../UserAvatar/UserListItem';
import UserBadgeItem from '../UserAvatar/UserBadgeItem';

const GroupChatModal = ({children}) => {
  const{isOpen,onOpen,onClose}=useDisclosure();
  const [groupChatName, setGroupChatName] = useState()
  const [selectedUsers,setSelectedUsers] = useState([])
  const[search,setSearch]=useState("");
  const [searchResult, setSearchResult] = useState([])
  const[loading,setLoading]=useState(false);

  const {user,chats,setChats}=ChatState();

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
      // toast({
      //   title: "Error Occured!",
      //   description: "Failed to Load the Search Results",
      //   status: "error",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom-left",
      // });
      console.log("error in create group")
    }
  };

 const handleSubmit = async () => {
    if (!groupChatName || !selectedUsers) {
      // toast({
      //   title: "Please fill all the feilds",
      //   status: "warning",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "top",
      // });
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post(
        `/api/chats/group`,
        {
          name: groupChatName,
          users: JSON.stringify(selectedUsers.map((u) => u._id)),
        },
        config
      );
      setChats([data, ...chats]);
      onClose();
      // toast({
      //   title: "New Group Chat Created!",
      //   status: "success",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom",
      // });
    } catch (error) {
      // toast({
      //   title: "Failed to Create the Chat!",
      //   description: error.response.data,
      //   status: "error",
      //   duration: 5000,
      //   isClosable: true,
      //   position: "bottom",
      // });
    }
  };


   const handleDelete = (delUser) => {
    setSelectedUsers(selectedUsers.filter((sel) => sel._id !== delUser._id));
  };



  const handleGroup = (userToAdd) => {
    if (selectedUsers.includes(userToAdd)) {
      toast({
        title: "User already added",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    setSelectedUsers([...selectedUsers, userToAdd]);
  };
  return (
    <div>
   <Drawer.Root size={{ base: "xs" }} >
      <Drawer.Trigger asChild>
        <span>{children}</span>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content >
            <Drawer.Header fontSize="35px"
            fontFamily="Work sans"
            display="flex"
            justifyContent="center">
              <Drawer.Title>Create Group Chat</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body display="flex" flexDir="column" alignItems="center">
         <Fieldset.Root size="lg" maxW="md">
           <Fieldset.Content>
        <Field.Root>
          <Input name="name" placeholder='Group Name'
          onChange={(e)=>{setGroupChatName(e.target.value)}}
          />
        </Field.Root>

        <Field.Root>
          <Input name="email" placeholder='Add User eg:john' 
          onChange={(e)=>handleSearch(e.target.value)}
          />
        </Field.Root>
      </Fieldset.Content>
         </Fieldset.Root>

          <Box w="100%" display="flex" flexWrap="wrap">
              {selectedUsers.map((u) => (
                <UserBadgeItem
                  key={u._id}
                  user={u}
                  handleFunction={() => handleDelete(u)}
                />
              ))}
            </Box>

          {loading ? (
              // <ChatLoading />
              <div>Loading...</div>
            ) : (
              searchResult
                ?.slice(0, 4)
                .map((user) => (
                  <UserListItem
                    key={user._id}
                    user={user}
                    handleFunction={() => handleGroup(user)}
                  />
                ))
            )}
            </Drawer.Body>
            <Drawer.Footer>
              <Button variant="outline" onClick={handleSubmit}>Create Chat</Button>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
    </div>
  )
}

export default GroupChatModal