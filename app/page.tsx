
import { Box, Heading, Text, Button, Center } from '@chakra-ui/react'

export default function Home() {
  return (
    <Box bg="gray.100" minH="100vh" p={5}>
      <Center flexDirection="column" gap={4}>
        <Heading as="h1" size="2xl" color="teal.500">
          ShinGoOn
        </Heading>
        <Text fontSize="xl" color="black">
          Protege tu auto del sol y aumenta tu seguridad.
        </Text>
        <Button colorPalette="orange" size="lg">
          Agendar Cita
        </Button>
      </Center>
    </Box>
  )
}