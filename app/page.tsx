'use client'

import Navbar from '@/components/Navbar' 
import Hero from '@/components/Hero'
import { Box, useDisclosure } from '@chakra-ui/react'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import ContactModal from '@/components/ContactModal'
import Footer from '@/components/Footer'
import Catalog from '@/components/Catalog'

export default function Home() {
  const {open, onOpen, onClose} = useDisclosure()
  return (
    <Box>
      <Navbar onOpenModal={onOpen}/>
      <Hero onOpenModal={onOpen}/>
      <Features />
      <Catalog />
      <Pricing onOpenModal={onOpen}/>
      <Footer />
      <ContactModal isOpen={open} onClose={onClose} />
    </Box>
  )
}