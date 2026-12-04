
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Perfil.css";

function Perfil() {
  const [editando, setEditando] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  // Busca os dados do usuário que entrou no sistema
  const usuarioSalvo = localStorage.getItem("usuario");
  const usuarioOriginal = usuarioSalvo
    ? JSON.parse(usuarioSalvo)
    : null;

  // Aceita os dados diretamente ou dentro de um objeto funcionário/usuário
  const dadosUsuario =
    usuarioOriginal?.funcionario ||
    usuarioOriginal?.usuario ||
    usuarioOriginal;

  const ehAdmin =
    dadosUsuario?.cargo?.toLowerCase() === "admin" ||
    dadosUsuario?.cargo?.toLowerCase() === "administrador" ||
    dadosUsuario?.tipo?.toLowerCase() === "admin";

  const [comprador, setComprador] = useState(() => {
    const perfilSalvo = localStorage.getItem("perfilComprador");
    const perfil = perfilSalvo ? JSON.parse(perfilSalvo) : {};

    return {
      nome: dadosUsuario?.nome || dadosUsuario?.name || perfil.nome || "",
      email: dadosUsuario?.email || perfil.email || "",
      telefone: dadosUsuario?.telefone || perfil.telefone || "",
      cpf: dadosUsuario?.cpf || perfil.cpf || "",
      endereco: dadosUsuario?.endereco || perfil.endereco || "",
    };
  });

  function atualizar(campo: string, valor: string) {
    setComprador((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  function salvar() {
    localStorage.setItem(
      "perfilComprador",
      JSON.stringify(comprador)
    );

    // Atualiza também os dados salvos do administrador
    if (ehAdmin && usuarioOriginal) {
      if (usuarioOriginal.funcionario) {
        usuarioOriginal.funcionario = {
          ...usuarioOriginal.funcionario,
          ...comprador,
        };
      } else if (usuarioOriginal.usuario) {
        usuarioOriginal.usuario = {
          ...usuarioOriginal.usuario,
          ...comprador,
        };
      } else {
        Object.assign(usuarioOriginal, comprador);
      }

      localStorage.setItem(
        "usuario",
        JSON.stringify(usuarioOriginal)
      );
    }

    setEditando(false);
    alert("Dados atualizados com sucesso!");
  }

  return (
    <div className="perfil-pagina">
      <header className="perfil-topo">
        <h2>CPL.</h2>

        <div className="perfil-menu-container">
          <button
            className="perfil-menu-botao"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            ☰ Menu
          </button>

          {menuAberto && (
            <nav className="perfil-menu-opcoes">
              <Link to="/loja" onClick={() => setMenuAberto(false)}>
                📚 Loja
              </Link>

              <Link to="/pedidos" onClick={() => setMenuAberto(false)}>
                🛍️ Pedidos
              </Link>

              <Link to="/entrega" onClick={() => setMenuAberto(false)}>
                🚚 Entrega
              </Link>
            </nav>
          )}
        </div>
      </header>

      <main className="perfil-conteudo">
        <div className="perfil-titulo">
          <h1>Meu Perfil</h1>
          <p>Gerencie suas informações na CPL.</p>
        </div>

        <section className="perfil-card">
          <div className="perfil-foto">👤</div>

          <h2>{comprador.nome || "Usuário CPL"}</h2>

          <span className="perfil-tipo">
            {ehAdmin ? "Administrador CPL" : "Comprador CPL"}
          </span>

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

            <div className="campo-perfil">
              <label>CPF</label>
              <input
                value={comprador.cpf}
                disabled={!editando}
                onChange={(e) => atualizar("cpf", e.target.value)}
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
                >
                  Salvar alterações
                </button>

                <button
                  className="perfil-voltar"
                  onClick={() => setEditando(false)}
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
