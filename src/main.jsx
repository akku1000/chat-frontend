import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import  {Provider}  from "./components/ui/provider"
// import { ChakraProvider } from '@chakra-ui/react'
import App from './App.jsx'
import ChatProvider from './Context/ChatProvider'

createRoot(document.getElementById('root')).render(

     <BrowserRouter>
    <Provider>
       <ChatProvider>
       <App />
      </ChatProvider>
    </Provider>
    </BrowserRouter>
)
