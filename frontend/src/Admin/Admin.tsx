
import { useEffect, useState } from "react";
import "./Admin.css";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  categoria: string;
  preco: number;
  estoque: number;
  descricao: string;
  isbn: string;
  ano: string;
  paginas: number;
  idioma: string;
  imagens: string[];
};

type Cliente = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
};

const CHAVE_LIVROS = "livrosCPL";
const API_URL = "http://localhost:3001";

function Admin() {
  const [aba, setAba] = useState<"livros" | "clientes">("livros");

  const [livros, setLivros] = useState<Livro[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregandoClientes, setCarregandoClientes] = useState(false);
  const [erroClientes, setErroClientes] = useState("");

  const [editando, setEditando] = useState<number | null>(null);
  const [clienteEditando, setClienteEditando] = useState<number | null>(null);

const [formulario, setFormulario] = useState({
  titulo: "",
  autor: "",
  editora: "",
  categoria: "Romance",
  preco: "",
  estoque: "",
  descricao: "",
  isbn: "",
  ano: "",
  paginas: "",
  idioma: "Português",
  imagem: ""
});

  const [formCliente, setFormCliente] = useState({
    nome: "",
    email: "",
    telefone: "",
    endereco: ""
  });

  useEffect(() => {
    const dados = localStorage.getItem(CHAVE_LIVROS);
    if (dados) {
      setLivros(JSON.parse(dados));
    }
  }, []);

  async function carregarClientes() {
    setCarregandoClientes(true);
    setErroClientes("");

    try {
      const resposta = await fetch(`${API_URL}/clientes`);

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os clientes.");
      }

      const dados = await resposta.json();
      setClientes(dados);
    } catch (erro) {
      setErroClientes(
        erro instanceof Error
          ? erro.message
          : "Erro ao conectar com o servidor."
      );
    } finally {
      setCarregandoClientes(false);
    }
  }

  useEffect(() => {
    if (aba === "clientes") {
      carregarClientes();
    }
  }, [aba]);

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
    categoria: "Romance",
    preco: "",
    estoque: "",
    descricao: "",
    isbn: "",
    ano: "",
    paginas: "",
    idioma: "Português",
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
    categoria: formulario.categoria,
    preco: Number(formulario.preco),
    estoque: Number(formulario.estoque),
    descricao: formulario.descricao,
    isbn: formulario.isbn,
    ano: formulario.ano,
    paginas: Number(formulario.paginas),
    idioma: formulario.idioma,
    imagens: formulario.imagem ? [formulario.imagem] : []
  };

  if (editando !== null) {
    salvarLivros(
      livros.map((livro) =>
        livro.id === editando ? novoLivro : livro
      )
    );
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
    categoria: livro.categoria || "Romance",
    preco: String(livro.preco),
    estoque: String(livro.estoque),
    descricao: livro.descricao || "",
    isbn: livro.isbn || "",
    ano: livro.ano || "",
    paginas: String(livro.paginas || ""),
    idioma: livro.idioma || "Português",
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

  function editarCliente(cliente: Cliente) {
    setClienteEditando(cliente.id);

    setFormCliente({
      nome: cliente.nome || "",
      email: cliente.email || "",
      telefone: cliente.telefone || "",
      endereco: cliente.endereco || ""
    });
  }

  async function salvarCliente(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (clienteEditando === null) return;

    try {
      const resposta = await fetch(
        `${API_URL}/clientes/${clienteEditando}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formCliente)
        }
      );

      if (!resposta.ok) {
        throw new Error("Não foi possível atualizar o cliente.");
      }

      setClienteEditando(null);
      setFormCliente({
        nome: "",
        email: "",
        telefone: "",
        endereco: ""
      });

      await carregarClientes();
      alert("Cliente atualizado com sucesso!");
    } catch (erro) {
      alert(
        erro instanceof Error
          ? erro.message
          : "Erro ao atualizar cliente."
      );
    }
  }

  async function excluirCliente(id: number) {
    if (!window.confirm("Deseja realmente excluir este cliente?")) {
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/clientes/${id}`, {
        method: "DELETE"
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível excluir o cliente.");
      }

      await carregarClientes();
      alert("Cliente excluído com sucesso!");
    } catch (erro) {
      alert(
        erro instanceof Error
          ? erro.message
          : "Erro ao excluir cliente."
      );
    }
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

      <nav className="admin-menu">
        <button
          className={aba === "livros" ? "ativo" : ""}
          onClick={() => setAba("livros")}
        >
          📚 Livros
        </button>

        <button
          className={aba === "clientes" ? "ativo" : ""}
          onClick={() => setAba("clientes")}
        >
          👥 Clientes
        </button>
      </nav>

      {aba === "livros" && (
        <>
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

<select
  value={formulario.categoria}
  onChange={(e) =>
    setFormulario({ ...formulario, categoria: e.target.value })
  }
>
  <option value="Romance">Romance</option>
  <option value="Suspense">Suspense</option>
  <option value="Drama">Drama</option>
</select>

<input
  placeholder="ISBN"
  value={formulario.isbn}
  onChange={(e) =>
    setFormulario({ ...formulario, isbn: e.target.value })
  }
/>

<input
  type="number"
  placeholder="Ano de publicação"
  min="0"
  value={formulario.ano}
  onChange={(e) =>
    setFormulario({ ...formulario, ano: e.target.value })
  }
/>

<input
  type="number"
  placeholder="Número de páginas"
  min="1"
  value={formulario.paginas}
  onChange={(e) =>
    setFormulario({ ...formulario, paginas: e.target.value })
  }
/>

<input
  placeholder="Idioma"
  value={formulario.idioma}
  onChange={(e) =>
    setFormulario({ ...formulario, idioma: e.target.value })
  }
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
  value={formulario.estoque}
  onChange={(e) =>
    setFormulario({ ...formulario, estoque: e.target.value })
  }
  required
/>

<textarea
  placeholder="Descrição ou sinopse do livro"
  value={formulario.descricao}
  onChange={(e) =>
    setFormulario({ ...formulario, descricao: e.target.value })
  }
/>

<label>Foto da capa do livro</label>

<input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const arquivo = e.target.files?.[0];

    if (!arquivo) return;

    const leitor = new FileReader();

    leitor.onload = () => {
      setFormulario((atual) => ({
        ...atual,
        imagem: String(leitor.result)
      }));
    };

    leitor.readAsDataURL(arquivo);
  }}
/>

{formulario.imagem && (
  <div style={{ margin: "15px 0" }}>
    <p>Pré-visualização da capa:</p>
    <img
      src={formulario.imagem}
      alt="Pré-visualização da capa"
      style={{
        width: "130px",
        height: "180px",
        objectFit: "cover",
        borderRadius: "8px"
      }}
    />
  </div>
)}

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
        </>
      )}

      {aba === "clientes" && (
        <section className="admin-listagem admin-clientes">
          <h2>Clientes cadastrados</h2>

          <button
            className="admin-atualizar"
            onClick={carregarClientes}
            disabled={carregandoClientes}
          >
            {carregandoClientes ? "Carregando..." : "Atualizar clientes"}
          </button>

          {erroClientes && (
            <p className="admin-erro">{erroClientes}</p>
          )}

          {carregandoClientes ? (
            <p>Carregando clientes...</p>
          ) : clientes.length === 0 ? (
            <p>Nenhum cliente cadastrado.</p>
          ) : (
            clientes.map((cliente) => (
              <div className="admin-cliente" key={cliente.id}>
                {clienteEditando === cliente.id ? (
                  <form className="admin-form-cliente" onSubmit={salvarCliente}>
                    <input
                      placeholder="Nome"
                      value={formCliente.nome}
                      onChange={(e) =>
                        setFormCliente({ ...formCliente, nome: e.target.value })
                      }
                      required
                    />

                    <input
                      type="email"
                      placeholder="E-mail"
                      value={formCliente.email}
                      onChange={(e) =>
                        setFormCliente({ ...formCliente, email: e.target.value })
                      }
                      required
                    />

                    <input
                      placeholder="Telefone"
                      value={formCliente.telefone}
                      onChange={(e) =>
                        setFormCliente({ ...formCliente, telefone: e.target.value })
                      }
                    />

                    <input
                      placeholder="Endereço"
                      value={formCliente.endereco}
                      onChange={(e) =>
                        setFormCliente({ ...formCliente, endereco: e.target.value })
                      }
                    />

                    <div className="admin-botoes">
                      <button type="submit">Salvar alterações</button>

                      <button
                        type="button"
                        onClick={() => setClienteEditando(null)}
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      <h3>{cliente.nome}</h3>
                      <p><strong>E-mail:</strong> {cliente.email}</p>
                      <p><strong>Telefone:</strong> {cliente.telefone || "Não informado"}</p>
                      <p><strong>Endereço:</strong> {cliente.endereco || "Não informado"}</p>
                    </div>

                    <div className="admin-acoes">
                      <button onClick={() => editarCliente(cliente)}>
                        Editar
                      </button>

                      <button
                        className="admin-excluir"
                        onClick={() => excluirCliente(cliente.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </section>
      )}

    </main>
  );
}

export default Admin;
