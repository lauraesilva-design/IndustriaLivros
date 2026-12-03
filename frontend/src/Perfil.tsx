
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Perfil.css";

interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
}

function Perfil() {
  const navigate = useNavigate();

  const [editando, setEditando] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  const [comprador, setComprador] = useState<Cliente>({
    id: 0,
    nome: "",
    email: "",
    telefone: "",
    endereco: "",
  });

  // Buscar dados reais da cliente logada
  useEffect(() => {
    async function carregarPerfil() {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const resposta = await fetch(
          "http://localhost:3001/clientes/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.erro || "Erro ao carregar perfil.");
        }

        setComprador(dados);
      } catch (erro) {
        setErro(
          erro instanceof Error
            ? erro.message
            : "Não foi possível carregar seu perfil."
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, [navigate]);

  function atualizar(campo: string, valor: string) {
    setComprador((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  // Salvar alterações no banco
  async function salvar() {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setSalvando(true);
    setErro("");

    try {
      const resposta = await fetch(
        "http://localhost:3001/clientes/me",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            nome: comprador.nome,
            email: comprador.email,
            telefone: comprador.telefone,
            endereco: comprador.endereco,
          }),
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Erro ao atualizar perfil.");
      }

      setComprador(dados.cliente);

      const usuarioSalvo = localStorage.getItem("usuario");

      if (usuarioSalvo) {
        const usuario = JSON.parse(usuarioSalvo);

        localStorage.setItem(
          "usuario",
          JSON.stringify({
            ...usuario,
            ...dados.cliente,
          })
        );
      }

      setEditando(false);
      alert("Dados atualizados com sucesso!");
    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Não foi possível salvar as alterações."
      );
    } finally {
      setSalvando(false);
    }
  }

  function cancelarEdicao() {
    setEditando(false);

    // Recuperar os dados atuais do banco
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:3001/clientes/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (resposta) => {
        const dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.erro || "Erro ao recuperar dados.");
        }

        setComprador(dados);
      })
      .catch((erro) => {
        setErro(
          erro instanceof Error ? erro.message : "Erro ao recuperar dados."
        );
      });
  }

  // Sair da conta
  function sair() {
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
    localStorage.removeItem("tipoConta");
    localStorage.removeItem("perfilComprador");

    navigate("/login");
  }

  if (carregando) {
    return (
      <div className="perfil-pagina">
        <p>Carregando perfil...</p>
      </div>
    );
  }

  return (
    <div className="perfil-pagina">
      <header className="perfil-topo">
        <h2>CPL.</h2>
        <Link to="/loja">Voltar à loja</Link>
      </header>

      <main className="perfil-conteudo">
        <div className="perfil-titulo">
          <h1>Meu Perfil</h1>
          <p>Gerencie suas informações na CPL.</p>
        </div>

        <section className="perfil-card">
          <div className="perfil-foto">👤</div>

          <h2>{comprador.nome}</h2>
          <span className="perfil-tipo">Comprador CPL</span>

          {erro && <p className="perfil-erro">{erro}</p>}

          <div className="perfil-informacoes">
            <div className="campo-perfil">
              <label>Nome completo</label>
              <input
                value={comprador.nome}
                disabled={!editando}
                onChange={(e) => atualizar("nome", e.target.value)}
              />
            </div>

            <div className="campo-perfil">
              <label>E-mail</label>
              <input
                type="email"
                value={comprador.email}
                disabled={!editando}
                onChange={(e) => atualizar("email", e.target.value)}
              />
            </div>

            <div className="campo-perfil">
              <label>Telefone</label>
              <input
                value={comprador.telefone}
                disabled={!editando}
                onChange={(e) => atualizar("telefone", e.target.value)}
              />
            </div>

            <div className="campo-perfil campo-largo">
              <label>Endereço</label>
              <input
                value={comprador.endereco}
                disabled={!editando}
                onChange={(e) => atualizar("endereco", e.target.value)}
              />
            </div>
          </div>

          <div className="perfil-botoes">
            {editando ? (
              <>
                <button
                  className="perfil-salvar"
                  onClick={salvar}
                  disabled={salvando}
                >
                  {salvando ? "Salvando..." : "Salvar alterações"}
                </button>

                <button
                  className="perfil-voltar"
                  onClick={cancelarEdicao}
                  disabled={salvando}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <button
                className="perfil-editar"
                onClick={() => setEditando(true)}
              >
                Editar meus dados
              </button>
            )}

            <Link to="/loja" className="perfil-voltar">
              Continuar comprando
            </Link>

            <button
              className="perfil-voltar"
              onClick={sair}
            >
              Sair da conta
            </button>
          </div>
        </section>

        <section className="perfil-pedidos">
          <h2>Meus pedidos</h2>
          <p>Você ainda não possui pedidos realizados.</p>
          <Link to="/loja">Explorar livros →</Link>
        </section>
      </main>

      <footer className="perfil-rodape">
        © 2026 CPL - Central de Página e Literatura
      </footer>
    </div>
  );
}

export default Perfil;
