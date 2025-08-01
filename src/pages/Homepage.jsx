import React from 'react'
import { Container,Box,Text } from '@chakra-ui/react'
import { Tabs} from '@chakra-ui/react'
import Login from "../component/Login"
import SignUp from "../component/SignUp"
import { useEffect } from 'react'
import { useNavigate } from "react-router-dom";
const Homepage = () => {

const navigate = useNavigate();

useEffect(() => {

    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user) navigate("/chats");
  }, [navigate]);

  return (
     <Container maxW='xl' centerContent>
        <Box
        display='flex' 
        justifyContent='center' 
        p={5} 
        w='100%' 
        m='40px 0 15px 0'
        bg='white' 
        color='black'
        borderRadius='1g'
        borderWidth='1px'
        >
           <Text fontSize='3xl'>GOS-SI-PS</Text>
        </Box>
       
       <Box bg='white' w='100%' p={4} borderRadius='1g'  borderWidth='1px'>
      <Tabs.Root variant="enclosed" maxW="md" fitted defaultValue={"tab-1"}>
      <Tabs.List>
        <Tabs.Trigger value="tab-1">Login</Tabs.Trigger>
        <Tabs.Trigger value="tab-2">SignUp</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="tab-1"><Login/></Tabs.Content>
      <Tabs.Content value="tab-2"><SignUp/></Tabs.Content>
    </Tabs.Root>
       </Box>
     </Container>
  )
}

export default Homepage