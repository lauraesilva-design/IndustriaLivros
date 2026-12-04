
import { useEffect, useState } from "react";
import "./Clientes.css";

type Cliente = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
};

function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarClientes() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await fetch("http://localhost:3001/clientes");

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os clientes.");
      }

      const dados = await resposta.json();
      setClientes(dados);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Erro ao conectar com o servidor."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  return (
    <main className="clientes-pagina">
      <header className="clientes-topo">
        <h1>CPL. <span>CLIENTES</span></h1>
        <a href="/loja">Voltar à loja</a>
      </header>

      <section className="clientes-conteudo">
        <h2>Clientes cadastrados</h2>
        <p>Listagem de clientes da Central de Página e Literatura.</p>

        <button onClick={carregarClientes}>
          Atualizar listagem
        </button>

        {carregando ? (
          <p>Carregando clientes...</p>
        ) : erro ? (
          <p>{erro}</p>
        ) : clientes.length === 0 ? (
          <p>Nenhum cliente cadastrado.</p>
        ) : (
          <div className="clientes-lista">
            {clientes.map((cliente) => (
              <article className="cliente-item" key={cliente.id}>
                <h3>{cliente.nome}</h3>
                <p><strong>E-mail:</strong> {cliente.email}</p>
                <p><strong>Telefone:</strong> {cliente.telefone || "Não informado"}</p>
                <p><strong>Endereço:</strong> {cliente.endereco || "Não informado"}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Clientes;
