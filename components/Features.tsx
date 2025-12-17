"use client";

import { Box, SimpleGrid, Icon, Text, Stack, Flex } from "@chakra-ui/react";
import { FaTemperatureLow, FaShieldAlt, FaEyeSlash } from "react-icons/fa"; 

interface FeatureProps {
  title: string;
  text: string;
  icon: React.ElementType;
}

const Feature = ({ title, text, icon }: FeatureProps) => {
  return (
    <Stack
      bg="whiteAlpha.50"
      p={6}
      rounded="xl"
      border="1px solid"
      borderColor="whiteAlpha.200"
      boxShadow="0 10px 30px rgba(0,0,0,0.4)"
      transition="all 0.3s"
      _hover={{
        transform: "translateY(-6px)",
        bg: "whiteAlpha.200",
        borderColor: "blue.500"
      }}
    >
      <Flex
        w={12}
        h={12}
        align={"center"}
        justify={"center"}
        rounded={"lg"}
        bg={"blue.600"}
        color={"white"}
        mb={2}
      >
        <Icon as={icon} w={6} h={6} />
      </Flex>
      <Text fontWeight={700} color="white" fontSize="lg">
        {title}
      </Text>
      <Text color={"gray.300"}>{text}</Text>
    </Stack>
  );
};

export default function Features() {
  return (
    <Box p={4} py={20} bg="black">
      <Stack gap={4} as={Box} textAlign={"center"} mb={10}>
        <Text
          fontSize={"xl"}
          fontWeight="bold"
          color={"blue.400"}
          textTransform="uppercase"
        >
          ¿Por qué elegirnos?
        </Text>
        <Text fontSize={"3xl"} fontWeight={"bold"} color="white">
          Tecnología Superior para tu Auto
        </Text>
      </Stack>

      <Box maxW="7xl" mx="auto">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={10}>
          <Feature
            icon={FaTemperatureLow}
            title={"Reducción de Calor"}
            text={
              "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?"
            }
          />
          <Feature
            icon={FaShieldAlt}
            title={"Protección UV al 99%"}
            text={
              "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?"
            }
          />
          <Feature
            icon={FaEyeSlash}
            title={"Privacidad y Seguridad"}
            text={
              "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?"
            }
          />
        </SimpleGrid>
      </Box>
    </Box>
  );
}
