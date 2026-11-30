
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./loja.css";
import { useNavigate } from "react-router-dom";
import umDia from "./images/U.D.jpg";
import ladoBom from "./images/U.L.B.D.V.jpg";
import culpaEstrelas from "./images/A.C.D.E.jpg";
import comoEuEra from "./images/C.E.E.A.D.V.jpg";
import diarioPaixao from "./images/D.D.P.jpg";
import eleanorPark from "./images/E&P.jpg";
import melhorMim from "./images/O.M.D.M.jpg";
import morroVentos from "./images/O.M.D.V.U.jpg";
import orgulhoPreconceito from "./images/Orgulho e preconceiro.jpg";
import psEuTeAmo from "./images/P.S.jpg";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  categoria: string;
  preco: number;
  estoque: number;
  images?: string;
};


const livros: Livro[] = [
  // ROMANCE
  { id: 1, titulo: "Orgulho e Preconceito", autor: "Jane Austen", editora: "Penguin Companhia", categoria: "Romance", preco: 39.90, estoque: 10, images: orgulhoPreconceito },
  { id: 2, titulo: "Como Eu Era Antes de Você", autor: "Jojo Moyes", editora: "Intrínseca", categoria: "Romance", preco: 42.90, estoque: 8, images: comoEuEra },
  { id: 3, titulo: "Diário de uma Paixão", autor: "Nicholas Sparks", editora: "Arqueiro", categoria: "Romance", preco: 35.90, estoque: 12, images: diarioPaixao },
  { id: 4, titulo: "O Melhor de Mim", autor: "Nicholas Sparks", editora: "Arqueiro", categoria: "Romance", preco: 45.00, estoque: 7, images: melhorMim },
  { id: 5, titulo: "A Culpa é das Estrelas", autor: "John Green", editora: "Intrínseca", categoria: "Romance", preco: 29.90, estoque: 15, images: culpaEstrelas },
  { id: 6, titulo: "P.S. Eu Te Amo", autor: "Cecelia Ahern", editora: "Novo Conceito", categoria: "Romance", preco: 38.50, estoque: 9, images: psEuTeAmo },
  { id: 7, titulo: "Um Dia", autor: "David Nicholls", editora: "Intrínseca", categoria: "Romance", preco: 32.90, estoque: 11, images: umDia },
  { id: 8, titulo: "O Lado Bom da Vida", autor: "Matthew Quick", editora: "Intrínseca", categoria: "Romance", preco: 49.90, estoque: 6, images: ladoBom },
  { id: 9, titulo: "Eleanor & Park", autor: "Rainbow Rowell", editora: "Novo Século", categoria: "Romance", preco: 37.90, estoque: 10, images: eleanorPark },
  { id: 10, titulo: "O Morro dos Ventos Uivantes", autor: "Emily Brontë", editora: "Zahar", categoria: "Romance", preco: 41.90, estoque: 8, images: morroVentos },

  // SUSPENSE
  { id: 11, titulo: "Assassinato no Expresso Oriente", autor: "Agatha Christie", editora: "HarperCollins", categoria: "Suspense", preco: 44.90, estoque: 10 },
  { id: 12, titulo: "E Não Sobrou Nenhum", autor: "Agatha Christie", editora: "HarperCollins", categoria: "Suspense", preco: 39.90, estoque: 7 },
  { id: 13, titulo: "Garota Exemplar", autor: "Gillian Flynn", editora: "Intrínseca", categoria: "Suspense", preco: 35.00, estoque: 12 },
  { id: 14, titulo: "A Paciente Silenciosa", autor: "Alex Michaelides", editora: "Record", categoria: "Suspense", preco: 47.90, estoque: 5 },
  { id: 15, titulo: "Caixa de Pássaros", autor: "Josh Malerman", editora: "Intrínseca", categoria: "Suspense", preco: 42.00, estoque: 9 },
  { id: 16, titulo: "O Código Da Vinci", autor: "Dan Brown", editora: "Arqueiro", categoria: "Suspense", preco: 38.90, estoque: 11 },
  { id: 17, titulo: "O Silêncio dos Inocentes", autor: "Thomas Harris", editora: "Record", categoria: "Suspense", preco: 45.90, estoque: 8 },
  { id: 18, titulo: "Antes de Dormir", autor: "S. J. Watson", editora: "Record", categoria: "Suspense", preco: 33.90, estoque: 13 },
  { id: 19, titulo: "A Mulher na Janela", autor: "A. J. Finn", editora: "Arqueiro", categoria: "Suspense", preco: 40.00, estoque: 6 },
  { id: 20, titulo: "O Homem de Giz", autor: "C. J. Tudor", editora: "Intrínseca", categoria: "Suspense", preco: 36.90, estoque: 10 },

  // DRAMA
  { id: 21, titulo: "A Hora da Estrela", autor: "Clarice Lispector", editora: "Rocco", categoria: "Drama", preco: 34.90, estoque: 10 },
  { id: 22, titulo: "Quarto de Despejo", autor: "Carolina Maria de Jesus", editora: "Ática", categoria: "Drama", preco: 42.90, estoque: 8 },
  { id: 23, titulo: "Vidas Secas", autor: "Graciliano Ramos", editora: "Record", categoria: "Drama", preco: 37.90, estoque: 12 },
  { id: 24, titulo: "Capitães da Areia", autor: "Jorge Amado", editora: "Companhia das Letras", categoria: "Drama", preco: 45.00, estoque: 7 },
  { id: 25, titulo: "Extraordinário", autor: "R. J. Palacio", editora: "Intrínseca", categoria: "Drama", preco: 39.90, estoque: 9 },
  { id: 26, titulo: "A Menina que Roubava Livros", autor: "Markus Zusak", editora: "Intrínseca", categoria: "Drama", preco: 32.90, estoque: 15 },
  { id: 27, titulo: "O Diário de Anne Frank", autor: "Anne Frank", editora: "Record", categoria: "Drama", preco: 48.90, estoque: 6 },
  { id: 28, titulo: "O Sol é para Todos", autor: "Harper Lee", editora: "José Olympio", categoria: "Drama", preco: 36.50, estoque: 11 },
  { id: 29, titulo: "A Cor Púrpura", autor: "Alice Walker", editora: "José Olympio", categoria: "Drama", preco: 41.90, estoque: 8 },
  { id: 30, titulo: "O Menino do Pijama Listrado", autor: "John Boyne", editora: "Seguinte", categoria: "Drama", preco: 35.90, estoque: 10 },
];


const categorias = ["Romance", "Suspense", "Drama"];

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function Loja() {
  const [busca, setBusca] = useState("");
  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [carrinho, setCarrinho] = useState<number[]>([]);
  const [modo, setModo] = useState("todos");

  const trilhos = useRef<Record<string, HTMLDivElement | null>>({});
  const navigate = useNavigate();

  function mover(categoria: string, direcao: number) {
    trilhos.current[categoria]?.scrollBy({
      left: direcao * 600,
      behavior: "smooth",
    });
  }

  function alternarFavorito(id: number) {
    setFavoritos((atual) =>
      atual.includes(id)
        ? atual.filter((f) => f !== id)
        : [...atual, id]
    );
  }

  function adicionar(id: number) {
    setCarrinho((atual) => [...atual, id]);
  }

  function remover(id: number) {
    setCarrinho((atual) => {
      const indice = atual.indexOf(id);
      if (indice === -1) return atual;

      return atual.filter((_, i) => i !== indice);
    });
  }

  const livrosVisiveis = livros.filter((livro) => {
    const correspondeBusca = livro.titulo
      .toLowerCase()
      .includes(busca.toLowerCase());

    const correspondeModo =
      modo === "todos" ||
      (modo === "favoritos" && favoritos.includes(livro.id)) ||
      (modo === "carrinho" && carrinho.includes(livro.id));

    return correspondeBusca && correspondeModo;
  });

  const total = carrinho.reduce((soma, id) => {
    const livro = livros.find((l) => l.id === id);
    return soma + (livro?.preco || 0);
  }, 0);

  return (
    <div className="loja-pagina">

      <header className="loja-cabecalho">

      <Link to="/perfil" className="loja-icone">
  👤
</Link>

        <div className="loja-busca">
          <input
            type="text"
            placeholder="Pesquisar livros pelo Nome"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <span>🔍</span>
        </div>

        <div className="loja-acoes">

          <button
            className={`loja-icone ${modo === "favoritos" ? "selecionado" : ""}`}
            onClick={() => setModo(modo === "favoritos" ? "todos" : "favoritos")}
            aria-label="Favoritos"
          >
            ♥
            {favoritos.length > 0 && (
              <small className="loja-contador">{favoritos.length}</small>
            )}
          </button>

          <button
            className={`loja-icone ${modo === "carrinho" ? "selecionado" : ""}`}
            onClick={() => setModo(modo === "carrinho" ? "todos" : "carrinho")}
            aria-label="Carrinho"
          >
            🛒
            {carrinho.length > 0 && (
              <small className="loja-contador">{carrinho.length}</small>
            )}
          </button>

        </div>
      </header>

      <main className="loja-conteudo">

        <Link to="/" className="loja-voltar">
          ← Voltar ao início
        </Link>

        <div className="favoritos-cabecalho">
          <h1>
            {modo === "favoritos"
              ? "♥ Meus Favoritos"
              : modo === "carrinho"
              ? "🛒 Meu Carrinho"
              : "Explore nossa coleção"}
          </h1>

          <p>
            {modo === "todos"
              ? "Encontre seu próximo livro favorito na CPL."
              : modo === "favoritos"
              ? "Seus livros favoritos estão aqui."
              : "Confira os livros adicionados ao seu carrinho."}
          </p>

          {modo !== "todos" && (
            <button
              className="voltar-loja"
              onClick={() => setModo("todos")}
            >
              Ver todos os livros
            </button>
          )}
        </div>

        {categorias.map((categoria) => {
          const livrosCategoria = livrosVisiveis.filter(
            (livro) => livro.categoria === categoria
          );

          if (livrosCategoria.length === 0) return null;

          return (
            <section className="categoria-secao" key={categoria}>

              <div className="categoria-titulo">
                <h2>{categoria}</h2>

                <div className="categoria-setas">
                  <button
                    onClick={() => mover(categoria, -1)}
                    aria-label={`Livros anteriores de ${categoria}`}
                  >
                    ❮
                  </button>

                  <button
                    onClick={() => mover(categoria, 1)}
                    aria-label={`Próximos livros de ${categoria}`}
                  >
                    ❯
                  </button>
                </div>
              </div>

              <div
                className="categoria-livros"
                ref={(element) => {
                  trilhos.current[categoria] = element;
                }}
              >

                {livrosCategoria.map((livro) => {
                  const quantidade = carrinho.filter(
                    (id) => id === livro.id
                  ).length;

                  return (
                    <article className="livro-card" key={livro.id}>

                      <button
                        className={`livro-coracao ${
                          favoritos.includes(livro.id) ? "ativo" : ""
                        }`}
                        onClick={() => alternarFavorito(livro.id)}
                        aria-label="Favoritar livro"
                      >
                        {favoritos.includes(livro.id) ? "♥" : "♡"}
                      </button>

                      <div className="livro-capa">
  <img
    src={livro.images}
    alt={livro.titulo}
    className="livro-imagem"
  />
</div>

                      <h3>{livro.titulo}</h3>

                      <p className="livro-autor">
                        {livro.autor}
                      </p>

                      <p className="livro-editora">
                        Editora: {livro.editora}
                      </p>

                      <strong className="livro-preco">
                        {moeda(livro.preco)}
                      </strong>

                      <p className="livro-estoque">
                        Estoque: {livro.estoque}
                      </p>

                      {modo === "carrinho" ? (
                        <div className="livro-controles">
                          <span>Quantidade: {quantidade}</span>

                          <button
                            className="livro-adicionar"
                            onClick={() => remover(livro.id)}
                          >
                            Remover 1
                          </button>
                        </div>
                      ) : (
                        <button
                          className="livro-adicionar"
                          onClick={() => adicionar(livro.id)}
                        >
                          Adicionar ao carrinho
                        </button>
                      )}

                    </article>
                  );
                })}

              </div>
            </section>
          );
        })}

        {livrosVisiveis.length === 0 && (
          <div className="loja-vazio">
            <h2>
              {modo === "favoritos"
                ? "Você ainda não tem favoritos!"
                : modo === "carrinho"
                ? "Seu carrinho está vazio!"
                : "Nenhum livro encontrado."}
            </h2>
            <button
              className="voltar-loja"
              onClick={() => {
                setModo("todos");
                setBusca("");
              }}
            >
              Voltar para a loja
            </button>
          </div>
        )}

        {modo === "carrinho" && carrinho.length > 0 && (
          <div className="carrinho-resumo">
            <h2>Resumo da compra</h2>

            <div className="resumo-linha">
              <span>Quantidade de itens:</span>
              <strong>{carrinho.length}</strong>
            </div>

            <div className="resumo-total">
              <span>Total:</span>
              <strong>{moeda(total)}</strong>
            </div>

            <button
              className="finalizar-compra"
              onClick={() => alert("Em breve você poderá finalizar sua compra!")}
            >
              Finalizar compra
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default Loja;
