import React from 'react'
import { HStack, Skeleton, SkeletonCircle, Stack } from "@chakra-ui/react"
const ChatLoading = () => {
  return (
    <div>
      <Stack>
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
      <Skeleton height="45px" />
    </Stack>
    </div>
  )
}

export default ChatLoading