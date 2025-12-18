'use client'

import { Stack, Flex, Button, Text, VStack, Box } from '@chakra-ui/react'

interface HeroProps {
  onOpenModal: () => void
}

export default function Hero( {onOpenModal}: HeroProps ) {

  const scrollToCatalog = () => {
    const section = document.getElementById('catalogo')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }
  
  return (
    <Flex
      w={'full'}
      h={'100vh'}
      backgroundImage={'url(https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop)'}
      backgroundSize={'cover'}
      backgroundPosition={'center center'}
      align="center"
      justify="center"
      position="relative"
    >
      {/* Overlay Oscuro */}
      <Box 
        position="absolute" 
        top={0} 
        left={0} 
        w="full" 
        h="full" 
        bg="blackAlpha.700"
        zIndex={1} 
      />

      {/* Contenido */}
      <VStack
        w={'full'}
        maxW="4xl"
        justify={'center'}
        px={{ base: 4, md: 8 }}
        textAlign="center"
        zIndex={2}
        gap={6}
      >
          <Text
            color={'white'}
            fontWeight={800}
            lineHeight={1.2}
            fontSize={{ base: '4xl', md: '6xl' }}
            textTransform="uppercase"
          >
            Estilo, Privacidad y <br />
            <Text as="span" color="blue.400">Protección Total</Text>
          </Text>
          
          <Text
            color={'gray.300'}
            fontSize={{ base: 'lg', md: '2xl' }}
            maxW="2xl"
          >
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?
          </Text>

          <Stack direction={{ base: 'column', sm: 'row' }} gap={4} mt={4}>
            <Button
              onClick={onOpenModal}
              size="lg"
              bg={'blue.600'}
              color={'white'}
              _hover={{ bg: 'blue.500' }}
              rounded="full"
              px={8}
            >
              Agendar Cita
            </Button>
            <Button
              onClick={scrollToCatalog}
              size="lg"
              variant="outline"
              color="white"
              _hover={{ bg: 'whiteAlpha.200' }}
              borderColor="white"
              rounded="full"
              px={8}
            >
              Ver Catálogo
            </Button>
          </Stack>
      </VStack>
    </Flex>
  )
}
