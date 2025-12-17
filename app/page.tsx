'use client'

import Navbar from '@/components/Navbar' 
import Hero from '@/components/Hero'
import { Box, useDisclosure } from '@chakra-ui/react'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import ContactModal from '@/components/ContactModal'

export default function Home() {
  const {open, onOpen, onClose} = useDisclosure()
  return (
    <Box>
      <Navbar onOpenModal={onOpen}/>
      <Hero onOpenModal={onOpen}/>
      <Features />
      <Pricing onOpenModal={onOpen}/>
      <ContactModal isOpen={open} onClose={onClose} />
    </Box>
  )
}