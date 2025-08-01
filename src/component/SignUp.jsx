import React from 'react'
import {
  Button,
  Field,
  Fieldset,
  FileUpload,
  For,
  Input,
  NativeSelect,
  Stack,
} from "@chakra-ui/react"
import { toaster } from "../components/ui/toaster"
// import { useToast } from "@chakra-ui/react";
import { useState } from 'react'
import { useNavigate }  from "react-router-dom"
import axios from 'axios'
const SignUp = () => {
   
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [cpassword, setCpassword] = useState('')
    // const [Pic, setPic] = useState();
    const [loading, setloading] = useState(false)
   const navigate = useNavigate();

    // const postdetails=(Pic)=>{
    //  setloading(true);
    //  if(Pic===undefined){
    //     toaster.create({
    //       description: "File saved successfully",
    //       duration: 6000,
    //     })
    //  }

      
    // };
    const Submithandler=async()=>{
         setloading(true);
         if(!name||!email||!password||!cpassword){
         toaster.success({
          title: "fill all fields",
          description: "File not saved successfully",
        })
          setloading(false);
          return;
         }

         if(password!=cpassword){
          // toaster.create({
          // description: "Password inncorect",
          // duration: 6000,
          // })
          return;
         }

         try {
          const config={
            headers:{
              "content-type":"application/json"
            },
          };
          const {data}=await axios.post("/api/user",{name,email,password},config);
          // toaster.create({
          // description: "File saved successfully",
          // duration: 6000,
          // })

          localStorage.setItem('userInfo',JSON.stringify(data));
          setloading(false);
          navigate("/chats");
         } 
         catch (error) {
          //  toaster.create({
          // description: error.response?.data?.message || "Signup failed",
          // duration: 6000,
          // })
          console.log("fail")
          setloading(false);
         }
     };
  return (
  <Fieldset.Root size="sm" maxW="md">

      <Fieldset.Content>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Input onChange={(e)=>setName(e.target.value)} name="name" placeholder='Enter Name'/>
        </Field.Root>

        <Field.Root>
          <Field.Label>Email address</Field.Label>
          <Input onChange={(e)=>setEmail(e.target.value)} name="email" type="email"  placeholder='Email'/>
        </Field.Root>

        <Field.Root>
          <Field.Label>Password</Field.Label>
           <Input onChange={(e)=>setPassword(e.target.value)} type="password"  placeholder='Password'/>
        </Field.Root>

         <Field.Root>
          <Field.Label>Confirm Password</Field.Label>
           <Input onChange={(e)=>setCpassword(e.target.value)}  type="password" placeholder='ConfirmPassword'/>
        </Field.Root>

     {/* <FileUpload.Root gap="1" maxWidth="300px">
      <FileUpload.HiddenInput onChange={(e)=>postdetails(e.target.files[0])}/>
      <FileUpload.Label>Upload Picture</FileUpload.Label>
      <Input asChild >
        <FileUpload.Trigger>
          <FileUpload.FileText />
        </FileUpload.Trigger>
      </Input>
     </FileUpload.Root> */}

     <Button colorPalette="teal" variant='solid'
      onClick={Submithandler}
      isLoading={loading}
      >
          Sign Up
      </Button>
      </Fieldset.Content>
    </Fieldset.Root>
  )
}

export default SignUp