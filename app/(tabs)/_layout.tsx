import { Stack } from "expo-router";
import { CarrinhoProvider } from "./contexts/CarrinhoContext";

export default function Layout() {
  return (
    <CarrinhoProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Loja" }} />
        <Stack.Screen name="carrinho" options={{ title: "Meu Carrinho" }} />
      </Stack>
    </CarrinhoProvider>
  );
}
