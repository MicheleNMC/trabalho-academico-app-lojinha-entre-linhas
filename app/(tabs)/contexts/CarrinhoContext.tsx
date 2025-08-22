import React, { createContext, ReactNode, useContext, useState } from "react";

interface Produto {
  id: string;
  nome: string;
  preco: number;
}

interface ItemCarrinho extends Produto {
  quantidade: number;
}

interface CarrinhoContextType {
  carrinho: ItemCarrinho[];
  adicionar: (produto: Produto) => void;
  remover: (id: string) => void;
  limpar: () => void;
  total: number;
}

const CarrinhoContext = createContext<CarrinhoContextType>(
  {} as CarrinhoContextType
);

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  function adicionar(produto: Produto) {
    setCarrinho((ant) => {
      const existente = ant.find((item) => item.id === produto.id);
      if (existente) {
        return ant.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...ant, { ...produto, quantidade: 1 }];
    });
  }

  function remover(id: string) {
    setCarrinho((ant) =>
      ant
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function limpar() {
    setCarrinho([]);
  }

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  return (
    <CarrinhoContext.Provider
      value={{ carrinho, adicionar, remover, limpar, total }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  return useContext(CarrinhoContext);
}
