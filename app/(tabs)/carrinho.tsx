import React from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCarrinho } from "./contexts/CarrinhoContext";

const formatarBRL = (valor: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    valor
  );

export default function Carrinho() {
  const { carrinho, remover, limpar, total } = useCarrinho();

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione produtos antes de finalizar.");
      return;
    }
    Alert.alert("Compra finalizada", `Total: ${formatarBRL(total)}`);
    limpar();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🛒 Meu Carrinho</Text>

      <FlatList
        data={carrinho}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nome}>
              {item.nome} x{item.quantidade}
            </Text>
            <Text>{formatarBRL(item.preco * item.quantidade)}</Text>
            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => remover(item.id)}
            >
              <Text style={styles.botaoTexto}>-</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total: {formatarBRL(total)}</Text>

      <TouchableOpacity style={styles.botaoFinalizar} onPress={finalizarCompra}>
        <Text style={styles.botaoTexto}>Finalizar Compra</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  item: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },
  nome: { fontSize: 16, fontWeight: "600" },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  botaoRemover: { backgroundColor: "#FF5252", padding: 6, borderRadius: 8 },
  botaoTexto: { color: "#fff", fontWeight: "bold" },
  botaoFinalizar: {
    backgroundColor: "#e22bd3ff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});
