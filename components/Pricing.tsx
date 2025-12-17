'use client'

import { Box, Stack, Text, Button, SimpleGrid, List, ListItem, Icon } from '@chakra-ui/react'
import { FaCheckCircle } from 'react-icons/fa'

interface PricingProps {
  onOpenModal : () => void
}

export default function Pricing( {onOpenModal}: PricingProps ) {
  const plans = [
    {
      name: 'Plan 1',
      price: '$1,200',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?',
      features: ['Beneficio','Beneficio','Beneficio','Beneficio'],
      popular: false
    },
    {
      name: 'Plan 2',
      price: '$2,500',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?',
      features: ['Beneficio','Beneficio','Beneficio','Beneficio','Beneficio'],
      popular: true // Este destacará
    },
    {
      name: 'Plan 3',
      price: '$4,500',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id qui incidunt vero magni illo repellendus praesentium, atque ut aspernatur sequi illum excepturi! Cum voluptatibus ullam adipisci sequi laudantium porro quia?',
      features: ['Beneficio','Beneficio','Beneficio','Beneficio','Beneficio'],
      popular: false
    }
  ]

  return (
    <Box py={20} px={4} bg="gray.900">
      <Stack gap={4} width={'100%'} direction={'column'} textAlign={'center'} mb={10}>
        <Text fontSize={'3xl'} fontWeight={'bold'} color="white">
          Planes y Precios
        </Text>
        <Text fontSize={'lg'} color={'gray.400'}>
          Elige el nivel de protección adecuado para ti.
        </Text>
      </Stack>

      <Box maxW="7xl" mx="auto">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
          {plans.map((plan, index) => (
            <Stack
              key={index}
              border="1px solid"
              borderColor={plan.popular ? 'blue.500' : 'gray.700'}
              bg="blackAlpha.600"
              rounded="2xl"
              p={6}
              gap={4}
              position="relative"
              transform={plan.popular ? { md: 'scale(1.05)' } : undefined}
              zIndex={plan.popular ? 1 : 0}
              boxShadow={plan.popular ? '0 0 20px rgba(49, 130, 206, 0.3)' : 'none'}
            >
              {plan.popular && (
                <Box
                  position="absolute"
                  top="-3"
                  right="50%"
                  transform="translateX(50%)"
                  bg="blue.500"
                  px={3}
                  py={1}
                  rounded="full"
                  fontSize="xs"
                  fontWeight="bold"
                  color="white"
                >
                  MÁS VENDIDO
                </Box>
              )}
              
              <Text fontSize="xl" fontWeight="bold" color="white">
                {plan.name}
              </Text>
              <Text fontSize="4xl" fontWeight="800" color="white">
                {plan.price}
              </Text>
              <Text color="gray.400" fontSize="sm">
                {plan.description}
              </Text>

              <List.Root gap={3} textAlign="start" px={2} color="gray.300">
                {plan.features.map((feature, fIndex) => (
                  <ListItem key={fIndex} display="flex" alignItems="center">
                    <Icon as={FaCheckCircle} color="blue.400" mr={2} />
                    <Text as="span" fontSize="sm">{feature}</Text>
                  </ListItem>
                ))}
              </List.Root>

              <Box pt={4}>
                <Button
                onClick={onOpenModal}
                  w="full"
                  bg={plan.popular ? 'blue.600' : 'whiteAlpha.200'}
                  color="white"
                  _hover={{ bg: plan.popular ? 'blue.500' : 'whiteAlpha.300' }}
                  rounded="xl"
                >
                  Elegir Plan
                </Button>
              </Box>
            </Stack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  )
}