import { Stack } from "expo-router";
import MenuLateral from "./MenuLateral";

const opcoesCabecalho = {
  headerStyle: { backgroundColor: "#5427F5" },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "bold" },
  headerBackVisible: false,
  headerLeft: () => <MenuLateral />,
};

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="Home"
        options={{ title: "Home", ...opcoesCabecalho }}
      />

      <Stack.Screen
        name="Profile"
        options={{ title: "Perfil", ...opcoesCabecalho }}
      />

      <Stack.Screen
        name="Produtos"
        options={{ title: "Fornecedores", ...opcoesCabecalho }}
      />

      <Stack.Screen
        name="AddProduto"
        options={{ title: "Cadastrar Fornecedor", ...opcoesCabecalho }}
      />

      <Stack.Screen
        name="produto/[id]/index"
        options={{ title: "Editar Fornecedor", ...opcoesCabecalho }}
      />
    </Stack>
  );
}
