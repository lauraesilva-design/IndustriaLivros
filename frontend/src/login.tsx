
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
      // Primeiro tenta o login de funcionário
      let resposta = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      let dados = await resposta.json();

      if (resposta.status === 401) {
        // Se não for funcionário, tenta como cliente
        resposta = await fetch("http://localhost:3001/login-cliente", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, senha }),
        });

        dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.erro || "Email ou senha inválidos.");
        }

        // Salva os dados do cliente
        const cliente = {
          ...dados.cliente,
          cargo: "Cliente",
          tipo: "cliente",
        };

        localStorage.setItem("usuario", JSON.stringify(cliente));
        localStorage.setItem("token", dados.token);
        localStorage.setItem("tipoConta", "cliente");

        navigate("/loja");
        return;
      }

      if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível entrar.");
      }

      // Salva os dados do funcionário
      localStorage.setItem(
        "usuario",
        JSON.stringify(dados.funcionario)
      );

      localStorage.setItem("token", dados.token);
      localStorage.setItem("tipoConta", "funcionario");

      const cargo = String(dados.funcionario.cargo)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();

      if (cargo === "GERENTE" || cargo === "ADMIN") {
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
