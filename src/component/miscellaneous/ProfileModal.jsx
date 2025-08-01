
import {useDisclosure} from "@chakra-ui/react"
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from '@chakra-ui/modal'
import { Button,Image,Text} from "@chakra-ui/react"
// import{ChatState} from "../../Context/ChatProvider"

const ProfileModal = ({user,children}) => {
    // const{user}=ChatState();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <div>
       {children ? (
        <span onClick={onOpen}>{children}</span>
      ) : (
         <span>Not Available</span>
      )}

     <Modal size="lg" onClose={onClose} isOpen={isOpen} isCentered>
        <ModalOverlay />
        <ModalContent h="410px">
          <ModalHeader
            fontSize="40px"
            fontFamily="Work sans"
            d="flex"
            justifyContent="center"
          >
            {user.name}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody
            d="flex"
            flexDir="column"
            alignItems="center"
            justifyContent="space-between"
          >
            <Image
              borderRadius="full"
              boxSize="150px"
              alt={user.name}
            />
            <Text
              fontSize={{ base: "28px", md: "30px" }}
            >
              Email: {user.email}
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
     </div>
  )
}

export default ProfileModal