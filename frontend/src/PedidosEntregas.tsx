
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PedidosEntregas.css";

const API_URL = "http://localhost:3001";

type ItemPedido = {
  id: number;
  quantidade: number;
  precoUnitario: number;
  livro?: {
    titulo: string;
    autor: string;
  };
};

type Pedido = {
  id: number;
  data: string;
  valorTotal: number;
  status: string;
  itens: ItemPedido[];
  entrega?: {
    endereco: string;
    dataEntrega: string;
    status: string;
  } | null;
};

function PedidosEntregas() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarPedidos() {
    try {
      setCarregando(true);
      setErro("");

      const token = localStorage.getItem("token");

      if (!token) {
        setErro("Faça login para visualizar seus pedidos.");
        return;
      }

      const resposta = await fetch(`${API_URL}/pedidos`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível carregar os pedidos.");
      }

      setPedidos(dados);
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao carregar pedidos."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPedidos();
  }, []);

  function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR");
  }

  function formatarValor(valor: number) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (
    <div className="pagina-pedidos">
      <header className="cabecalho-pedidos">
        <div>
          <h1>CPL.</h1>
          <p>Central de Página e Literatura</p>
        </div>

        <nav>
          <Link to="/loja">Voltar à loja</Link>
          <Link to="/perfil">Meu perfil</Link>
        </nav>
      </header>

      <main className="conteudo-pedidos">
        <h2>Meus pedidos e entregas</h2>
        <p>Acompanhe suas compras e veja o andamento dos seus pedidos.</p>

        <button
          className="botao-atualizar"
          onClick={carregarPedidos}
        >
          Atualizar pedidos
        </button>

        {carregando && <p>Carregando seus pedidos...</p>}

        {erro && <p className="mensagem-erro">{erro}</p>}

        {!carregando && !erro && pedidos.length === 0 && (
          <div className="sem-pedidos">
            <h3>Você ainda não possui pedidos.</h3>
            <p>Quando realizar uma compra, ela aparecerá aqui.</p>
            <Link to="/loja">Ir para a loja</Link>
          </div>
        )}

        <div className="lista-pedidos">
          {pedidos.map((pedido) => (
            <section className="card-pedido" key={pedido.id}>
              <div className="topo-pedido">
                <h3>Pedido #{pedido.id}</h3>
                <span className="status-pedido">{pedido.status}</span>
              </div>

              <p>
                <strong>Data:</strong> {formatarData(pedido.data)}
              </p>

              <h4>Livros do pedido</h4>

              {pedido.itens?.length ? (
                pedido.itens.map((item) => (
                  <div className="item-pedido" key={item.id}>
                    <div>
                      <strong>{item.livro?.titulo || `Livro #${item.id}`}</strong>
                      <p>{item.livro?.autor || "Autor não informado"}</p>
                      <p>Quantidade: {item.quantidade}</p>
                    </div>

                    <strong>
                      {formatarValor(item.precoUnitario * item.quantidade)}
                    </strong>
                  </div>
                ))
              ) : (
                <p>Os itens deste pedido não foram informados.</p>
              )}

              <div className="total-pedido">
                Total: {formatarValor(pedido.valorTotal)}
              </div>

              <div className="informacoes-entrega">
                <h4>Informações da entrega</h4>

                {pedido.entrega ? (
                  <>
                    <p>
                      <strong>Endereço:</strong> {pedido.entrega.endereco}
                    </p>
                    <p>
                      <strong>Data prevista:</strong>{" "}
                      {formatarData(pedido.entrega.dataEntrega)}
                    </p>
                    <p>
                      <strong>Status:</strong> {pedido.entrega.status}
                    </p>
                  </>
                ) : (
                  <p>Não há informações de entrega para este pedido.</p>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default PedidosEntregas;
