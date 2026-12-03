
import { useEffect, useState } from "react";
import "./Admin.css";

const API_URL = "http://localhost:3001";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  genero: string;
  preco: number;
  quantidade: number;
};

function Admin() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [editando, setEditando] = useState<number | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [formulario, setFormulario] = useState({
    titulo: "",
    autor: "",
    editora: "",
    genero: "",
    preco: "",
    quantidade: ""
  });

  // Buscar token
  function obterToken() {
    return localStorage.getItem("token");
  }

  // Buscar livros na API
  async function carregarLivros() {
    setCarregando(true);
    setErro("");

    try {
      const resposta = await fetch(`${API_URL}/livros`, {
        headers: {
          Authorization: `Bearer ${obterToken()}`
        }
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Erro ao buscar livros.");
      }

      setLivros(Array.isArray(dados) ? dados : []);
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao carregar livros."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  function limparFormulario() {
    setFormulario({
      titulo: "",
      autor: "",
      editora: "",
      genero: "",
      preco: "",
      quantidade: ""
    });

    setEditando(null);
  }

  // Cadastrar ou editar livro
  async function cadastrarLivro(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    const dadosLivro = {
      titulo: formulario.titulo,
      autor: formulario.autor,
      editora: formulario.editora,
      genero: formulario.genero,
      preco: Number(formulario.preco),
      quantidade: Number(formulario.quantidade)
    };

    try {
      const resposta = await fetch(
        editando !== null
          ? `${API_URL}/livros/${editando}`
          : `${API_URL}/livros`,
        {
          method: editando !== null ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${obterToken()}`
          },
          body: JSON.stringify(dadosLivro)
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível salvar o livro.");
      }

      setMensagem(
        editando !== null
          ? "Livro atualizado com sucesso!"
          : "Livro cadastrado com sucesso!"
      );

      limparFormulario();
      await carregarLivros();
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao salvar livro."
      );
    }
  }

  // Preencher formulário para edição
  function editarLivro(livro: Livro) {
    setEditando(livro.id);

    setFormulario({
      titulo: livro.titulo,
      autor: livro.autor,
      editora: livro.editora,
      genero: livro.genero,
      preco: String(livro.preco),
      quantidade: String(livro.quantidade)
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Excluir livro
  async function excluirLivro(id: number) {
    if (!window.confirm("Deseja realmente excluir este livro?")) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      const resposta = await fetch(`${API_URL}/livros/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${obterToken()}`
        }
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível excluir o livro.");
      }

      setMensagem("Livro excluído com sucesso!");
      await carregarLivros();
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao excluir livro."
      );
    }
  }

  const totalEstoque = livros.reduce(
    (total, livro) => total + livro.quantidade,
    0
  );

  return (
    <main className="admin-pagina">

      <header className="admin-cabecalho">
        <div>
          <h1>CPL. <span>ADMIN</span></h1>
          <p>Painel de gerenciamento da livraria</p>
        </div>

        <a href="/loja">Voltar para loja →</a>
      </header>

      <section className="admin-resumo">

        <div className="admin-card">
          <span>Livros cadastrados</span>
          <h2>{livros.length}</h2>
        </div>

        <div className="admin-card">
          <span>Unidades em estoque</span>
          <h2>{totalEstoque}</h2>
        </div>

        <div className="admin-card">
          <span>Livros sem estoque</span>
          <h2>
            {livros.filter((livro) => livro.quantidade === 0).length}
          </h2>
        </div>

      </section>

      <section className="admin-formulario">

        <h2>
          {editando !== null ? "Editar livro" : "Cadastrar novo livro"}
        </h2>

        <form onSubmit={cadastrarLivro}>

          <input
            placeholder="Título do livro"
            value={formulario.titulo}
            onChange={(e) =>
              setFormulario({ ...formulario, titulo: e.target.value })
            }
            required
          />

          <input
            placeholder="Autor"
            value={formulario.autor}
            onChange={(e) =>
              setFormulario({ ...formulario, autor: e.target.value })
            }
            required
          />

          <input
            placeholder="Editora"
            value={formulario.editora}
            onChange={(e) =>
              setFormulario({ ...formulario, editora: e.target.value })
            }
            required
          />

          <input
            placeholder="Gênero"
            value={formulario.genero}
            onChange={(e) =>
              setFormulario({ ...formulario, genero: e.target.value })
            }
            required
          />

          <input
            type="number"
            placeholder="Preço"
            min="0.01"
            step="0.01"
            value={formulario.preco}
            onChange={(e) =>
              setFormulario({ ...formulario, preco: e.target.value })
            }
            required
          />

          <input
            type="number"
            placeholder="Quantidade em estoque"
            min="0"
            step="1"
            value={formulario.quantidade}
            onChange={(e) =>
              setFormulario({ ...formulario, quantidade: e.target.value })
            }
            required
          />

          <div className="admin-botoes">
            <button type="submit">
              {editando !== null ? "Salvar alterações" : "Cadastrar livro"}
            </button>

            {editando !== null && (
              <button type="button" onClick={limparFormulario}>
                Cancelar edição
              </button>
            )}
          </div>

        </form>

        {mensagem && <p className="estoque-ok">{mensagem}</p>}
        {erro && <p className="estoque-zero">{erro}</p>}

      </section>

      <section className="admin-listagem">

        <h2>Gerenciar livros cadastrados</h2>

        {carregando ? (
          <p>Carregando livros...</p>
        ) : erro ? (
          <p>{erro}</p>
        ) : livros.length === 0 ? (
          <p>Nenhum livro encontrado.</p>
        ) : (
          livros.map((livro) => (

            <div className="admin-livro" key={livro.id}>

              <div className="admin-livro-info">
                <h3>{livro.titulo}</h3>
                <p>{livro.autor} • {livro.editora}</p>
                <p>{livro.genero}</p>

                <strong>
                  R$ {livro.preco.toFixed(2).replace(".", ",")}
                </strong>

                <p className={
                  livro.quantidade > 0
                    ? "estoque-ok"
                    : "estoque-zero"
                }>
                  {livro.quantidade > 0
                    ? `${livro.quantidade} unidades disponíveis`
                    : "Sem estoque"}
                </p>
              </div>

              <div className="admin-acoes">

                <button onClick={() => editarLivro(livro)}>
                  Editar
                </button>

                <button
                  className="admin-excluir"
                  onClick={() => excluirLivro(livro.id)}
                >
                  Excluir
                </button>

              </div>

            </div>

          ))
        )}

      </section>

    </main>
  );
}

export default Admin;
