import React, { useState } from 'react'
import {ChatState} from "../context/ChatProvider"
import SideDrawer from '../component/miscellaneous/SideDrawer'
import MyChats from '../component/miscellaneous/MyChats'
import ChatBox from '../component/miscellaneous/ChatBox'
import { Box } from '@chakra-ui/react';
const ChatPage = () => {
const {user}=ChatState();
const [fetchAgain,setFetchAgain]=useState(false)
  return (
    <div style={{width:"100%",color:"white"}}>
        {user&&<SideDrawer/>}
        <Box display="flex" 
        justifyContent="space-between"
        w="100%" h="91vh" p="10px" color="white">
          {user&&<MyChats fetchAgain={fetchAgain}/>}
          {user&&<ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain}/>}
        </Box>
    </div>
  )
}

export default ChatPage