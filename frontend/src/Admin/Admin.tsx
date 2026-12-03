
import { useEffect, useState } from "react";
import "./Admin.css";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  preco: number;
  estoque: number;
  descricao: string;
  imagens: string[];
};

const CHAVE_LIVROS = "livrosCPL";

function Admin() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [editando, setEditando] = useState<number | null>(null);

  const [formulario, setFormulario] = useState({
    titulo: "",
    autor: "",
    editora: "",
    preco: "",
    estoque: "",
    descricao: "",
    imagem: ""
  });

  useEffect(() => {
    const dados = localStorage.getItem(CHAVE_LIVROS);

    if (dados) {
      setLivros(JSON.parse(dados));
    }
  }, []);

  function salvarLivros(novosLivros: Livro[]) {
    setLivros(novosLivros);
    localStorage.setItem(CHAVE_LIVROS, JSON.stringify(novosLivros));

    window.dispatchEvent(new Event("livrosAtualizados"));
  }

  function limparFormulario() {
    setFormulario({
      titulo: "",
      autor: "",
      editora: "",
      preco: "",
      estoque: "",
      descricao: "",
      imagem: ""
    });

    setEditando(null);
  }

  function cadastrarLivro(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const novoLivro: Livro = {
      id: editando ?? Date.now(),
      titulo: formulario.titulo,
      autor: formulario.autor,
      editora: formulario.editora,
      preco: Number(formulario.preco),
      estoque: Number(formulario.estoque),
      descricao: formulario.descricao,
      imagens: formulario.imagem
        ? [formulario.imagem]
        : []
    };

    if (editando !== null) {
      const atualizados = livros.map((livro) =>
        livro.id === editando ? novoLivro : livro
      );

      salvarLivros(atualizados);
    } else {
      salvarLivros([...livros, novoLivro]);
    }

    limparFormulario();
  }

  function editarLivro(livro: Livro) {
    setEditando(livro.id);

    setFormulario({
      titulo: livro.titulo,
      autor: livro.autor,
      editora: livro.editora,
      preco: String(livro.preco),
      estoque: String(livro.estoque),
      descricao: livro.descricao || "",
      imagem: livro.imagens?.[0] || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function excluirLivro(id: number) {
    if (window.confirm("Deseja realmente excluir este livro?")) {
      salvarLivros(livros.filter((livro) => livro.id !== id));
    }
  }

  function alterarEstoque(id: number, quantidade: number) {
    const atualizados = livros.map((livro) =>
      livro.id === id
        ? {
            ...livro,
            estoque: Math.max(0, livro.estoque + quantidade)
          }
        : livro
    );

    salvarLivros(atualizados);
  }

  const totalEstoque = livros.reduce(
    (total, livro) => total + livro.estoque,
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
            {livros.filter((livro) => livro.estoque === 0).length}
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
            value={formulario.estoque}
            onChange={(e) =>
              setFormulario({ ...formulario, estoque: e.target.value })
            }
            required
          />

          <input
            placeholder="Caminho da imagem (opcional)"
            value={formulario.imagem}
            onChange={(e) =>
              setFormulario({ ...formulario, imagem: e.target.value })
            }
          />

          <textarea
            placeholder="Descrição do livro"
            value={formulario.descricao}
            onChange={(e) =>
              setFormulario({ ...formulario, descricao: e.target.value })
            }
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
      </section>

      <section className="admin-listagem">

        <h2>Gerenciar livros cadastrados</h2>

        {livros.length === 0 ? (
          <p>Nenhum livro encontrado. Cadastre seu primeiro livro.</p>
        ) : (

          livros.map((livro) => (

            <div className="admin-livro" key={livro.id}>

              <div className="admin-livro-info">
                <h3>{livro.titulo}</h3>
                <p>{livro.autor} • {livro.editora}</p>
                <strong>
                  R$ {livro.preco.toFixed(2).replace(".", ",")}
                </strong>

                <p className={livro.estoque > 0 ? "estoque-ok" : "estoque-zero"}>
                  {livro.estoque > 0
                    ? `${livro.estoque} unidades disponíveis`
                    : "Sem estoque"}
                </p>
              </div>

              <div className="admin-acoes">

                <div className="admin-quantidade">
                  <button onClick={() => alterarEstoque(livro.id, -1)}>
                    −
                  </button>

                  <span>{livro.estoque}</span>

                  <button onClick={() => alterarEstoque(livro.id, 1)}>
                    +
                  </button>
                </div>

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
