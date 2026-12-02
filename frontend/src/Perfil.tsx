
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Perfil.css";

function Perfil() {
  const [editando, setEditando] = useState(false);

  const [comprador, setComprador] = useState(() => {
    const salvo = localStorage.getItem("perfilComprador");

    return salvo
      ? JSON.parse(salvo)
      : {
          nome: "Nome do Comprador",
          email: "comprador@email.com",
          telefone: "(41) 99999-9999",
          cpf: "000.000.000-00",
          endereco: "Rua Exemplo, 123 - Curitiba/PR",
        };
  });

  function atualizar(campo: string, valor: string) {
    setComprador((anterior: typeof comprador) => ({
      ...anterior,
      [campo]: valor,
    }));
  }

  function salvar() {
    localStorage.setItem(
      "perfilComprador",
      JSON.stringify(comprador)
    );

    setEditando(false);
    alert("Dados atualizados com sucesso!");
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
