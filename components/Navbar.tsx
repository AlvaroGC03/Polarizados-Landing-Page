'use client'

import {
  Box,
  Flex,
  Text,
  IconButton,
  Button,
  Stack,
  useDisclosure,
  Link,
  HStack
} from '@chakra-ui/react'
import { IoMenu, IoClose } from 'react-icons/io5'

interface NavbarProps {
  onOpenModal: () => void
}

export default function Navbar( {onOpenModal}: NavbarProps ) {
  const { open, onToggle} = useDisclosure()

  return (
    <Box position="fixed" w="100%" zIndex={100} bg="blackAlpha.900" borderBottom="1px solid" borderColor="whiteAlpha.200" backdropFilter="blur(10px)">
      <Flex
        minH={'60px'}
        py={{ base: 2 }}
        px={{ base: 4 }}
        align={'center'}
        justify={'space-between'}
      >
        {/* Botón Hamburguesa (Móvil) */}
        <Flex display={{ base: 'flex', md: 'none' }}>
          <IconButton
            onClick={onToggle}
            variant="ghost"
            color="white"
          > 
             {open ? <IoClose size={24} /> : <IoMenu size={24} />}
          </IconButton>
        </Flex>

        {/* LOGO */}
        <Flex flex={{ base: 1 }} justify={{ base: 'center', md: 'start' }} align="center">
          <Text
            fontFamily={'heading'}
            color={'white'}
            fontWeight="bold"
            fontSize="xl"
            letterSpacing="wider"
          >
            POLARIZADOS <Text as="span" color="blue.400">GUIA</Text>
          </Text>

          {/* Menú de Escritorio */}
          <Flex display={{ base: 'none', md: 'flex' }} ml={10}>
             <HStack gap={6}>
                {NAV_ITEMS.map((item) => (
                   <Link key={item.label} href={item.href} color="gray.300" _hover={{ color: 'white', textDecoration: 'none' }} fontWeight="medium">
                      {item.label}
                   </Link>
                ))}
             </HStack>
          </Flex>
        </Flex>

        {/* Botón Cotizar */}
        <Stack
          flex={{ base: 1, md: 0 }}
          justify={'flex-end'}
          direction={'row'}
          gap={6}
        >
          <Button
            onClick={onOpenModal}
            display={{ base: 'none', md: 'inline-flex' }}
            px={3}
            size="sm"
            fontWeight={600}
            color={'white'}
            bg={'blue.600'}
            _hover={{
              bg: 'blue.500',
            }}
          >
            Cotizar Ahora
          </Button>
        </Stack>
      </Flex>

      {/* Menú para Móvil */}
      {open && (
        <Box pb={4} display={{ md: 'none' }} bg="blackAlpha.900">
          <Stack as={'nav'} gap={4} p={4}>
            {NAV_ITEMS.map((navItem) => (
              <Link 
                key={navItem.label} 
                href={navItem.href} 
                color="gray.300" 
                onClick={onToggle} 
                py={2}
                borderBottom="1px solid"
                borderColor="whiteAlpha.100"
              >
                {navItem.label}
              </Link>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  )
}

const NAV_ITEMS = [
  { label: 'Inicio', href: '#' },
  { label: 'Servicios', href: '#' },
  { label: 'Beneficios', href: '#' },
  { label: 'Contacto', href: '#' },
]