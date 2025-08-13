import { useDisclosure } from "@chakra-ui/react";
import { CloseButton, Dialog, Portal } from "@chakra-ui/react";
import { Button, Image, Text } from "@chakra-ui/react";
import { Avatar } from "@chakra-ui/react";
// import{ChatState} from "../../Context/ChatProvider"

const ProfileModal = ({ user, children }) => {
  // const{user}=ChatState();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <div>
      {children ? (
        <span onClick={onOpen}>{children}</span>
      ) : (
        <span>Not Available</span>
      )}

      {/* <Modal size="lg" onClose={onClose} isOpen={isOpen} isCentered>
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
      </Modal> */}

      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button variant="outline" size="sm">
            My Profile
          </Button>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header
                fontSize="40px"
                fontFamily="Work sans"
                display="flex"
                justifyContent="center"
              >
                <Dialog.Title> {user.name}</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body
                display="flex"
                flexDir="column"
                alignItems="center"
                justifyContent="space-between"
              >
                <Avatar.Root size="sm">
                  <Avatar.Fallback name={user.name} />
                </Avatar.Root>
                <Text fontSize={{ base: "28px", md: "30px" }}>
                  Email: {user.email}
                </Text>
              </Dialog.Body>

              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Close</Button>
                </Dialog.ActionTrigger>
              </Dialog.Footer>

              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  );
};

export default ProfileModal;
