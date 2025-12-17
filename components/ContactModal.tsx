"use client";

import {
  Dialog,
  Button,
  Input,
  VStack,
  Text,
  Stack,
  DialogActionTrigger,
} from "@chakra-ui/react";
import { toaster } from "./ui/toaster";
import { useState } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const inputStyles = {
    bg: "whiteAlpha.100",
    padding: 2,
    _placeholder: { color: "gray.500" },
    _focus: { borderColor: "blue.500", bg: "whiteAlpha.200", outline:"none", boxShadow: "0 0 0 1px var(--chackra-color-blue-500)" }
}
export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onClose(); 

      toaster.create({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo vía WhatsApp en breve.",
        type: "success",
        duration: 5000,
      });
    }, 1000);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} placement="center">
      <Dialog.Trigger />
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content
          bg="gray.900"
          color="white"
          border="1px solid"
          borderColor="whiteAlpha.200"
          p={6}
        >
          <Dialog.CloseTrigger />
          <Dialog.Header>
            <Dialog.Title fontWeight="bold" fontSize="2xl" mb={10}>
              Cotiza tu Polarizado
            </Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <form id="contact-form" onSubmit={handleSubmit}>
              <VStack gap={6} align="stretch" mb={5}>
                <Stack gap={2}>
                  <Text fontSize="lg" color="gray.400">
                    WhatsApp
                  </Text>
                  <Input placeholder="Ej. Lorem ipsum dolor sit, amet consectetur adipisicing elit." {...inputStyles} />
                </Stack>

                <Stack gap={2}>
                  <Text fontSize="lg" color="gray.400">
                    Modelo del Auto
                  </Text>
                  <Input placeholder="Ej. Lorem ipsum dolor sit, amet consectetur adipisicing elit." {...inputStyles} />
                </Stack>

                <Stack gap={2}>
                  <Text fontSize="lg" color="gray.400">
                    Mensaje
                  </Text>
                  <Input placeholder="Ej. Lorem ipsum dolor sit, amet consectetur adipisicing elit." {...inputStyles}/>
                </Stack>
              </VStack>
            </form>
          </Dialog.Body>
          <Dialog.Footer>
            <Stack direction="row" gap={5}>
            <Dialog.ActionTrigger asChild>
              <Button variant="ghost" color="gray.400">
                Cancelar
              </Button>
            </Dialog.ActionTrigger>
            <DialogActionTrigger>
              <Button
                type="submit"
                form="contact-form"
                bg="blue.600"
                color="white"
                px={1}
                _hover={{ bg: "blue.500" }}
                loading={isSubmitting}
              >Enviar Solicitud</Button>
            </DialogActionTrigger>
            </Stack>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}
