import React from 'react'
import { useState } from 'react'
import{Button,
  Field,
  Fieldset,
  Input,}from '@chakra-ui/react'
import { useNavigate }  from "react-router-dom"
import { toaster } from "../components/ui/toaster"
import axios from 'axios'
const Login = () => {
     const [email, setEmail] = useState('')
     const [password, setPassword] = useState('')
     const [loading, setLoading] = useState(false)
     const navigate = useNavigate();
const Submithandler=async()=>{
         setLoading(true);
         if(!email||!password){
         toaster.success({
          title: "fill all fields",
          description: "File not saved successfully",
        })
          setLoading(false);
          return;
         }

         try {
          const config={
            headers:{
              "content-type":"application/json"
            },
          };
          const {data}=await axios.post("/api/user/login",{email,password},config);
          // toaster.create({
          // description: "File saved successfully",
          // duration: 6000,
          // })

          localStorage.setItem('userInfo',JSON.stringify(data));
          setLoading(false);
          navigate("/chats");
         } 
         catch (error) {
           toaster.create({
          description: error.response?.data?.message || "Signup failed",
          duration: 6000,
          })
          setLoading(false);
         }
    };
  return (
   <Fieldset.Root size="sm" maxW="md">
   
         <Fieldset.Content>

           <Field.Root>
             <Field.Label>Email address</Field.Label>
             <Input onChange={(e)=>setEmail(e.target.value)} value={email} type="email"  placeholder='Email'/>
           </Field.Root>
   
           <Field.Root>
             <Field.Label>Password</Field.Label>
              <Input onChange={(e)=>setPassword(e.target.value)} value={password} type="password"  placeholder='Password'/>
           </Field.Root>

            <Button colorPalette="teal" variant='solid'
                 onClick={Submithandler}
                 isLoading={loading}
                 >
                    Login
            </Button>

             <Button
             variant='solid'
             colorPalette="teal"
             width='100%'
             isLoading={loading}
             onClick={()=>{
                setEmail("guest@example.com");
                setPassword("123456");
             }}
             >
                    GuestUser
            </Button>
         </Fieldset.Content>
       </Fieldset.Root>
  )
}

export default Login