import { Heading, HStack, Text, VStack } from "@gluestack-ui/themed";
import { UserPhoto } from "./UsePhoto";

export function HomeHeader() {
  return (
    <HStack bg="$gray600" pt="$16" pb="$6" px="$8" alignItems="center" gap="$4">
      <UserPhoto source={{ uri: 'https://github.com/GustavoLobo0.png' }} alt="Foto do usuário" size="md" />
      <VStack>
        <Text color="$gray100" fontSize="$sm">Olá</Text>
        <Heading color="$gray100" fontSize="$md">Gustavo Cesar</Heading>
      </VStack>
    </HStack>
  )
}