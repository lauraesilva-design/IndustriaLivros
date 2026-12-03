
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import logo from "./images/logo.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  async function entrar(e: React.FormEvent) {
    e.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const resposta = await fetch(
        "https://forja-tarde-backend-2h8m.onrender.com/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, senha }),
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível entrar.");
      }

      // Salva os dados do funcionário
      localStorage.setItem(
        "usuario",
        JSON.stringify(dados.funcionario)
      );

      // Salva o token de autenticação
      localStorage.setItem("token", dados.token);

      // Direciona conforme o cargo
      if (
        ["ADMIN", "FUNCIONARIO"].includes(
          String(dados.funcionario.cargo).toUpperCase()
        )
      ) {
        navigate("/");
      } else {
        navigate("/loja");
      }

    } catch (erro) {
      setErro(
        erro instanceof Error
          ? erro.message
          : "Erro ao realizar login."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-pagina">
      <div className="login-caixa">
        <img src={logo} alt="Logo CPL" className="login-logo" />

        <h1>Entrar na CPL</h1>
        <p className="login-subtitulo">Acesse sua conta</p>

        <form onSubmit={entrar} className="login-form">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          {erro && (
            <p className="login-erro">{erro}</p>
          )}

          <button type="submit" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="login-cadastro">
          Não possui conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>

        <Link to="/" className="login-voltar">
          ← Voltar ao início
        </Link>
      </div>
    </div>
  );
}

export default Login;
