"use client";

import { Box, Flex, Separator, Stack, Text, HStack, Icon, Link, IconButton, SimpleGrid } from "@chakra-ui/react";
import { IoMailSharp, IoLogoWhatsapp } from "react-icons/io5";
import { FaInstagram, FaTwitter, FaYoutube, FaFacebook } from 'react-icons/fa'

// Un pequeño componente auxiliar para los títulos de las columnas (DRY)
const ListHeader = ({ children }: { children: React.ReactNode }) => {
  return (
    <Text fontWeight={'bold'} fontSize={'lg'} mb={2} color={'white'}>
      {children}
    </Text>
  )
}

export default function Footer() {
  return (
    <Box as="footer" bg="gray.900" pt={10} pb={10} color="gray.400">
      <Box px={4}>
        <Separator borderColor="whiteAlpha.300" />
      </Box>

      <Flex justify="center" align="center" py={20} px={4}>
        <Stack 
            direction={{ base: "column", md: "row" }}
            gap={{ base: 8, md: 20 }}
            align="center" 
            textAlign="center"
        >
          <Text
            fontFamily={"heading"}
            color={"white"}
            fontWeight="bold"
            fontSize="3xl"
            letterSpacing="wider"
          >
            POLARIZADOS{" "}
            <Text as="span" color="blue.400">
              GUIA
            </Text>
          </Text>

          <Stack align="center">
            <Text fontSize="lg" color="gray.300">Para atención, quejas y sugerencias:</Text>
            <Stack direction={{ base: "column", md: "row" }} gap={4}>
                <HStack>
                    <Icon fontSize="2xl" color="white"><IoLogoWhatsapp /></Icon> 
                    <Link href="#" color="gray.400" _hover={{ color: "blue.400" }}>+52 55 1234 5678</Link>
                </HStack>
                <HStack>
                    <Icon fontSize="2xl" color="white"><IoMailSharp /></Icon> 
                    <Link href="#" color="gray.400" _hover={{ color: "blue.400" }}>hola@polarizadosguia.com</Link>
                </HStack>
            </Stack>
          </Stack>

          <Stack align="center">
            <Text fontSize="lg" color="gray.300">Denuncia anónima:</Text>
            <HStack>
                <Icon fontSize="2xl" color="white"><IoMailSharp /></Icon> 
                <Link href="#" color="gray.400" _hover={{ color: "blue.400" }}>denuncia@polarizadosguia.com</Link>
            </HStack>
          </Stack>

          <HStack gap={2}>
              <IconButton aria-label="Facebook" variant="ghost" color="white" rounded="full" _hover={{ bg: "blue.600" }}>
                  <FaFacebook size={20} />
              </IconButton>
              <IconButton aria-label="Instagram" variant="ghost" color="white" rounded="full" _hover={{ bg: "pink.600" }}>
                  <FaInstagram size={20} />
              </IconButton>
              <IconButton aria-label="Twitter" variant="ghost" color="white" rounded="full" _hover={{ bg: "blue.400" }}>
                  <FaTwitter size={20} />
              </IconButton>
              <IconButton aria-label="Youtube" variant="ghost" color="white" rounded="full" _hover={{ bg: "red.600" }}>
                  <FaYoutube />
              </IconButton>
          </HStack>

        </Stack>
      </Flex>

      <Box px={4}>
        <Separator borderColor="whiteAlpha.300" />
      </Box>

      <Box px={4} py={10}>
        <SimpleGrid 
            columns={{ base: 1, sm: 2, md: 4 }} // 1 columna en cel, 2 en tablet, 4 en PC
            gap={8} 
            maxW="7xl" 
            mx="auto"
            textAlign={{ base: "center", md: "left" }} // Centrado en móvil, izquierda en PC
        >
            {/* Columna 1 */}
            <Stack align={{ base: "center", md: "flex-start" }}>
                <ListHeader>Servicios</ListHeader>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
            </Stack>

            {/* Columna 2 */}
            <Stack align={{ base: "center", md: "flex-start" }}>
                <ListHeader>Empresa</ListHeader>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
            </Stack>

            {/* Columna 3 */}
            <Stack align={{ base: "center", md: "flex-start" }}>
                <ListHeader>Soporte</ListHeader>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
            </Stack>

            {/* Columna 4: Legal / Copyright */}
            <Stack align={{ base: "center", md: "flex-start" }}>
                <ListHeader>Legal</ListHeader>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Link href={'#'} _hover={{ color: 'blue.400' }}>Enlace</Link>
                <Box pt={4}>
                    <Text fontSize="sm">© 2025 Polarizados Guía.</Text>
                    <Text fontSize="xs">Todos los derechos reservados.</Text>
                </Box>
            </Stack>
        </SimpleGrid>
      </Box>

    </Box>
  );
}