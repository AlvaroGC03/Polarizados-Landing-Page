'use client'

import { Box, Container, SimpleGrid, Text, Stack, Badge, Image, Flex } from '@chakra-ui/react'

// Datos simulados (En un futuro podrían venir de una base de datos)
const projects = [
  {
    id: 1,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=2064&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 6,
    title: 'Vehículo',
    category: 'Paquete 1',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop',
  },
]

export default function Catalog() {
  return (
    <Box id="catalogo" bg="gray.900" py={20}>
      <Flex align="center" justify="center">
        <Container maxW="7xl" px={4}>
            
            <Stack gap={4} textAlign="center" mb={12}>
            <Text color="blue.400" fontWeight="bold" letterSpacing="wide" textTransform="uppercase" fontSize="sm">
                Nuestro Trabajo
            </Text>
            <Text fontSize={{ base: "3xl", md: "4xl" }} fontWeight="800" color="white">
                Galería de Resultados
            </Text>
            <Text color="gray.400" fontSize="lg" maxW="2xl" mx="auto">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum, qui earum sint veritatis rerum alias obcaecati ipsam cupiditate sit. Vero neque delectus aspernatur in quod laudantium unde reiciendis facere assumenda?
            </Text>
            </Stack>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8}>
            {projects.map((project) => (
                <Box 
                    key={project.id} 
                    position="relative" 
                    overflow="hidden" 
                    rounded="2xl"
                    border="1px solid"
                    borderColor="whiteAlpha.100"
                >
                <Box 
                    h="300px" 
                    overflow="hidden"
                >
                    <Image 
                        src={project.image} 
                        alt={project.title}
                        objectFit="cover"
                        w="full"
                        h="full"
                        transition="transform 0.5s ease"
                        _hover={{ transform: "scale(1.1)" }} 
                    />
                </Box>

                <Box 
                    position="absolute" 
                    bottom={0} 
                    left={0} 
                    w="full" 
                    bgGradient="linear(to-t, blackAlpha.900, transparent)" 
                    p={6}
                    pt={20} 
                >
                    <Flex justify="space-between" align="flex-end">
                        <Stack gap={1}>
                            <Text color="white" fontWeight="bold" fontSize="xl">
                                {project.title}
                            </Text>
                            <Badge colorScheme="blue" bg="blue.600" color="white" px={2} py={0.5} rounded="md" alignSelf="start">
                                {project.category}
                            </Badge>
                        </Stack>
                    </Flex>
                </Box>
                </Box>
            ))}
            </SimpleGrid>
        </Container>
      </Flex>
    </Box>
  )
}