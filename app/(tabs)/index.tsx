import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const produtos = [
    { id: "1", nome: "Colar de Miçanga Rose", preco: 20 },
    { id: "2", nome: "Colar de Miçanga Blue", preco: 20 },
    { id: "3", nome: "Colar de Miçanga Green", preco: 20 },
  ];

  const [carrinho, setCarrinho] = useState<
    { id: string; nome: string; preco: number }[]
  >([]);
  const [pagamento, setPagamento] = useState<string | null>(null);

  const adicionarCarrinho = (item: {
    id: string;
    nome: string;
    preco: number;
  }) => {
    setCarrinho([...carrinho, item]);
  };

  const calcularTotal = () => {
    return carrinho.reduce((soma, item) => soma + item.preco, 0);
  };

  const finalizarCompra = () => {
    if (carrinho.length === 0) {
      Alert.alert(
        "Carrinho vazio",
        "Adicione produtos antes de finalizar a compra"
      );
      return;
    }

    if (!pagamento) {
      Alert.alert("Escolha o pagamento", "Selecione Pix, Débito ou Crédito");
      return;
    }

    Alert.alert(
      "Compra finalizada 🎉",
      `Pagamento via ${pagamento}. Total: R$ ${calcularTotal()}`
    );
    setCarrinho([]);
    setPagamento(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🛍 Entre Nós</Text>

      <Text style={styles.subtitulo}>Produtos disponíveis</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.produto}>
            <Text>
              {item.nome} - R$ {item.preco}
            </Text>
            <Button title="Adicionar" onPress={() => adicionarCarrinho(item)} />
          </View>
        )}
      />

      <Text style={styles.subtitulo}>Carrinho</Text>
      {carrinho.length === 0 ? (
        <Text style={styles.vazio}>Carrinho vazio</Text>
      ) : (
        carrinho.map((item, index) => (
          <Text key={index}>
            {item.nome} - R$ {item.preco}
          </Text>
        ))
      )}

      <Text style={styles.total}>Total: R$ {calcularTotal()}</Text>

      <Text style={styles.subtitulo}>Forma de Pagamento</Text>
      <View style={styles.pagamentos}>
        {["Pix", "Débito", "Crédito"].map((opcao) => (
          <TouchableOpacity
            key={opcao}
            style={[
              styles.botaoPagamento,
              pagamento === opcao && styles.selecionado,
            ]}
            onPress={() => setPagamento(opcao)}
          >
            <Text style={styles.textoPagamento}>{opcao}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Finalizar Compra" onPress={finalizarCompra} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitulo: { fontSize: 18, fontWeight: "bold", marginTop: 15 },
  produto: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  vazio: { fontStyle: "italic", color: "gray" },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
  pagamentos: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 15,
  },
  botaoPagamento: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#333",
  },
  selecionado: { backgroundColor: "#93ee8fff" },
  textoPagamento: { fontSize: 16, fontWeight: "500" },
});
