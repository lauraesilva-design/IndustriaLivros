import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./loja.css";
import {
  UserRound,
  Heart,
  ShoppingCart,
  Search
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  umDia,
  ladoBom,
  culpaEstrelas,
  psEuTeAmo,
  comoEuEra,
  diarioPaixao,
  eleanorPark,
  melhorMim,
  morroVentos,
  orgulhoPreconceito,
  assassinatoExpresso,
  naoSobrouNenhum,
  garotaExemplar,
  pacienteSilenciosa,
  caixaPassaros,
  codigoVinci,
  silencioInocentes,
  antesDormir,
  mulherJanela,
  homemGiz,
  horaEstrela,
  quartoDespejo,
  vidasSecas,
  capitaesAreia,
  extraordinario,
  diarioAnneFrank,
  solTodos,
  corPurpura,
  meninoPijama,
  aMeninaLivros,
} from "./images";
import DetalhesLivro from "./DetalhesLivros";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  categoria: string;
  preco: number;
  estoque: number;
  images?: string;
  descricao?: string;
  ano?: string;
  idioma?: string;
  paginas?: string;
  imagens?: string[];
};

const livrosIniciais: Livro[] = [
  // ROMANCE
  {
    id: 1,
    titulo: "Orgulho e Preconceito",
    autor: "Jane Austen",
    editora: "Penguin Companhia",
    categoria: "Romance",
    preco: 39.9,
    estoque: 10,
    images: orgulhoPreconceito,
  },
  {
    id: 2,
    titulo: "Como Eu Era Antes de Você",
    autor: "Jojo Moyes",
    editora: "Intrínseca",
    categoria: "Romance",
    preco: 42.9,
    estoque: 8,
    images: comoEuEra,
  },
  {
    id: 3,
    titulo: "Diário de uma Paixão",
    autor: "Nicholas Sparks",
    editora: "Arqueiro",
    categoria: "Romance",
    preco: 35.9,
    estoque: 12,
    images: diarioPaixao,
  },
  {
    id: 4,
    titulo: "O Melhor de Mim",
    autor: "Nicholas Sparks",
    editora: "Arqueiro",
    categoria: "Romance",
    preco: 45.0,
    estoque: 7,
    images: melhorMim,
  },
  {
    id: 5,
    titulo: "A Culpa é das Estrelas",
    autor: "John Green",
    editora: "Intrínseca",
    categoria: "Romance",
    preco: 29.9,
    estoque: 15,
    images: culpaEstrelas,
  },
  {
    id: 6,
    titulo: "P.S. Eu Te Amo",
    autor: "Cecelia Ahern",
    editora: "Novo Conceito",
    categoria: "Romance",
    preco: 38.5,
    estoque: 9,
    images: psEuTeAmo,
  },
  {
    id: 7,
    titulo: "Um Dia",
    autor: "David Nicholls",
    editora: "Intrínseca",
    categoria: "Romance",
    preco: 32.9,
    estoque: 11,
    images: umDia,
  },
  {
    id: 8,
    titulo: "O Lado Bom da Vida",
    autor: "Matthew Quick",
    editora: "Intrínseca",
    categoria: "Romance",
    preco: 49.9,
    estoque: 6,
    images: ladoBom,
  },
  {
    id: 9,
    titulo: "Eleanor & Park",
    autor: "Rainbow Rowell",
    editora: "Novo Século",
    categoria: "Romance",
    preco: 37.9,
    estoque: 10,
    images: eleanorPark,
  },
  {
    id: 10,
    titulo: "O Morro dos Ventos Uivantes",
    autor: "Emily Brontë",
    editora: "Zahar",
    categoria: "Romance",
    preco: 41.9,
    estoque: 8,
    images: morroVentos,
  },

  // SUSPENSE
  {
    id: 11,
    titulo: "Assassinato no Expresso Oriente",
    autor: "Agatha Christie",
    editora: "HarperCollins",
    categoria: "Suspense",
    preco: 44.9,
    estoque: 10,
    images: assassinatoExpresso,
  },
  {
    id: 12,
    titulo: "E Não Sobrou Nenhum",
    autor: "Agatha Christie",
    editora: "HarperCollins",
    categoria: "Suspense",
    preco: 39.9,
    estoque: 7,
    images: naoSobrouNenhum,
  },
  {
    id: 13,
    titulo: "Garota Exemplar",
    autor: "Gillian Flynn",
    editora: "Intrínseca",
    categoria: "Suspense",
    preco: 35.0,
    estoque: 12,
    images: garotaExemplar,
  },
  {
    id: 14,
    titulo: "A Paciente Silenciosa",
    autor: "Alex Michaelides",
    editora: "Record",
    categoria: "Suspense",
    preco: 47.9,
    estoque: 5,
    images: pacienteSilenciosa,
  },
  {
    id: 15,
    titulo: "Caixa de Pássaros",
    autor: "Josh Malerman",
    editora: "Intrínseca",
    categoria: "Suspense",
    preco: 42.0,
    estoque: 9,
    images: caixaPassaros,
  },
  {
    id: 16,
    titulo: "O Código Da Vinci",
    autor: "Dan Brown",
    editora: "Arqueiro",
    categoria: "Suspense",
    preco: 38.9,
    estoque: 11,
    images: codigoVinci,
  },
  {
    id: 17,
    titulo: "O Silêncio dos Inocentes",
    autor: "Thomas Harris",
    editora: "Record",
    categoria: "Suspense",
    preco: 45.9,
    estoque: 8,
    images: silencioInocentes,
  },
  {
    id: 18,
    titulo: "Antes de Dormir",
    autor: "S. J. Watson",
    editora: "Record",
    categoria: "Suspense",
    preco: 33.9,
    estoque: 13,
    images: antesDormir,
  },
  {
    id: 19,
    titulo: "A Mulher na Janela",
    autor: "A. J. Finn",
    editora: "Arqueiro",
    categoria: "Suspense",
    preco: 40.0,
    estoque: 6,
    images: mulherJanela,
  },
  {
    id: 20,
    titulo: "O Homem de Giz",
    autor: "C. J. Tudor",
    editora: "Intrínseca",
    categoria: "Suspense",
    preco: 36.9,
    estoque: 10,
    images: homemGiz,
  },

  // DRAMA
  {
    id: 21,
    titulo: "A Hora da Estrela",
    autor: "Clarice Lispector",
    editora: "Rocco",
    categoria: "Drama",
    preco: 34.9,
    estoque: 10,
    images: horaEstrela,
  },
  {
    id: 22,
    titulo: "Quarto de Despejo",
    autor: "Carolina Maria de Jesus",
    editora: "Ática",
    categoria: "Drama",
    preco: 42.9,
    estoque: 8,
    images: quartoDespejo,
  },
  {
    id: 23,
    titulo: "Vidas Secas",
    autor: "Graciliano Ramos",
    editora: "Record",
    categoria: "Drama",
    preco: 37.9,
    estoque: 12,
    images: vidasSecas,
  },
  {
    id: 24,
    titulo: "Capitães da Areia",
    autor: "Jorge Amado",
    editora: "Companhia das Letras",
    categoria: "Drama",
    preco: 45.0,
    estoque: 7,
    images: capitaesAreia,
  },
  {
    id: 25,
    titulo: "Extraordinário",
    autor: "R. J. Palacio",
    editora: "Intrínseca",
    categoria: "Drama",
    preco: 39.9,
    estoque: 9,
    images: extraordinario,
  },
  {
    id: 26,
    titulo: "A Menina que Roubava Livros",
    autor: "Markus Zusak",
    editora: "Intrínseca",
    categoria: "Drama",
    preco: 32.9,
    estoque: 15,
    images: aMeninaLivros,
  },
  {
    id: 27,
    titulo: "O Diário de Anne Frank",
    autor: "Anne Frank",
    editora: "Record",
    categoria: "Drama",
    preco: 48.9,
    estoque: 6,
    images: diarioAnneFrank,
  },
  {
    id: 28,
    titulo: "O Sol é para Todos",
    autor: "Harper Lee",
    editora: "José Olympio",
    categoria: "Drama",
    preco: 36.5,
    estoque: 11,
    images: solTodos,
  },
  {
    id: 29,
    titulo: "A Cor Púrpura",
    autor: "Alice Walker",
    editora: "José Olympio",
    categoria: "Drama",
    preco: 41.9,
    estoque: 8,
    images: corPurpura,
  },
  {
    id: 30,
    titulo: "O Menino do Pijama Listrado",
    autor: "John Boyne",
    editora: "Seguinte",
    categoria: "Drama",
    preco: 35.9,
    estoque: 10,
    images: meninoPijama,
  },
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
  const [livroSelecionado, setLivroSelecionado] = useState<Livro | null>(null);
  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [carrinho, setCarrinho] = useState<number[]>([]);
  const [modo, setModo] = useState("todos");

  const [finalizarAberto, setFinalizarAberto] = useState(false);

const [recebimento, setRecebimento] = useState("");

const [endereco, setEndereco] = useState("");

const [pagamento, setPagamento] = useState("");

  const trilhos = useRef<Record<string, HTMLDivElement | null>>({});
  const navigate = useNavigate();
  const [livros, setLivros] = useState<Livro[]>(() => {
  const dados = localStorage.getItem("livrosCPL");

  const cadastrados: Livro[] = dados ? JSON.parse(dados) : [];

  return [
    ...livrosIniciais,
    ...cadastrados.map((livro) => ({
      ...livro,
      images: livro.imagens?.[0] || livro.images || ""
    }))
  ];
});

useEffect(() => {
  function atualizarLivros() {
    const dados = localStorage.getItem("livrosCPL");

    const cadastrados: Livro[] = dados ? JSON.parse(dados) : [];

    setLivros([
      ...livrosIniciais,
      ...cadastrados.map((livro) => ({
        ...livro,
        images: livro.imagens?.[0] || livro.images || ""
      }))
    ]);
  }

  window.addEventListener("livrosAtualizados", atualizarLivros);

  return () => {
    window.removeEventListener("livrosAtualizados", atualizarLivros);
  };
}, []);

  function mover(categoria: string, direcao: number) {
    trilhos.current[categoria]?.scrollBy({
      left: direcao * 600,
      behavior: "smooth",
    });
  }

  function alternarFavorito(id: number) {
    setFavoritos((atual) =>
      atual.includes(id) ? atual.filter((f) => f !== id) : [...atual, id],
    );
  }

  function adicionar(id: number) {
    const livro = livros.find((l) => l.id === id);

    if (!livro || livro.estoque <= 0) {
      alert("Este livro não possui estoque disponível!");
      return;
    }

    const quantidadeAtual = carrinho.filter((item) => item === id).length;

    if (quantidadeAtual >= livro.estoque) {
      alert("Quantidade máxima disponível em estoque atingida!");
      return;
    }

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

  function confirmarCompra() {
  if (!recebimento) {
    alert("Informe se deseja receber os livros.");
    return;
  }

  if (recebimento === "entrega" && !endereco.trim()) {
    alert("Informe o endereço de entrega.");
    return;
  }

  if (!pagamento) {
    alert("Escolha uma forma de pagamento.");
    return;
  }

  alert("Pedido realizado com sucesso!");

  setCarrinho([]);
  setFinalizarAberto(false);
  setRecebimento("");
  setEndereco("");
  setPagamento("");
  setModo("todos");
}

  return (
    <div className="loja-pagina">
      <header className="loja-cabecalho">
      <Link to="/perfil" className="icone-perfil">
  <UserRound size={27} strokeWidth={1.8} />
</Link>

        <div className="loja-busca">
          <input
            type="text"
            placeholder="Pesquisar livros pelo Nome"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <Search size={21} />
        </div>

        <div className="loja-acoes">
          <button
            className={`loja-icone ${modo === "favoritos" ? "selecionado" : ""}`}
            onClick={() =>
              setModo(modo === "favoritos" ? "todos" : "favoritos")
            }
            aria-label="Favoritos"
          >
            <Heart
  size={27}
  fill={modo === "favoritos" ? "white" : "none"}
  strokeWidth={1.8}
/>
            {favoritos.length > 0 && (
              <small className="loja-contador">{favoritos.length}</small>
            )}
          </button>

          <button
            className={`loja-icone ${modo === "carrinho" ? "selecionado" : ""}`}
            onClick={() => setModo(modo === "carrinho" ? "todos" : "carrinho")}
            aria-label="Carrinho"
          >
            <ShoppingCart size={28} strokeWidth={1.8} />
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
            <button className="voltar-loja" onClick={() => setModo("todos")}>
              Ver todos os livros
            </button>
          )}
        </div>

        {categorias.map((categoria) => {
          const livrosCategoria = livrosVisiveis.filter(
            (livro) => livro.categoria === categoria,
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
                    (id) => id === livro.id,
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

                      <div
                        className="livro-capa"
                        onClick={() => setLivroSelecionado(livro)}
                        style={{ cursor: "pointer" }}
                      >
                        <img
                          src={livro.images}
                          alt={livro.titulo}
                          className="livro-imagem"
                        />
                      </div>

                      <h3
                        onClick={() => setLivroSelecionado(livro)}
                        style={{ cursor: "pointer" }}
                      >
                        {livro.titulo}
                      </h3>

                      <p className="livro-autor">{livro.autor}</p>

                      <p className="livro-editora">Editora: {livro.editora}</p>

                      <strong className="livro-preco">
                        {moeda(livro.preco)}
                      </strong>

                      <p className="livro-estoque">
                        {livro.estoque > 0
                          ? `Estoque disponível: ${livro.estoque}`
                          : "Sem estoque disponível"}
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
                          disabled={livro.estoque <= 0}
                        >
                          {livro.estoque > 0
                            ? "Adicionar ao carrinho"
                            : "Sem estoque"}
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
  onClick={() => setFinalizarAberto(true)}
>
  Finalizar compra
</button>
          </div>
        )}


{finalizarAberto && (
  <div className="finalizacao-fundo">
    <div className="finalizacao-card">

      <button
        className="fechar-finalizacao"
        onClick={() => setFinalizarAberto(false)}
      >
        ×
      </button>

      <h1>Finalizar pedido</h1>
      <p>Complete as informações para concluir sua compra.</p>

      <h3>Resumo do pedido</h3>
      <p>Quantidade de livros: {carrinho.length}</p>
      <h2>{moeda(total)}</h2>

      <hr />

      <h3>Deseja receber os livros?</h3>

      <label>
        <input
          type="radio"
          name="recebimento"
          value="entrega"
          checked={recebimento === "entrega"}
          onChange={() => setRecebimento("entrega")}
        />
        Sim, desejo receber em casa.
      </label>

      <label>
        <input
          type="radio"
          name="recebimento"
          value="retirada"
          checked={recebimento === "retirada"}
          onChange={() => setRecebimento("retirada")}
        />
        Não, vou retirar na loja.
      </label>

      {recebimento === "entrega" && (
        <div>
          <h3>Endereço de entrega</h3>

          <input
            type="text"
            placeholder="Rua e número"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />
        </div>
      )}

      {recebimento === "retirada" && (
        <div className="endereco-loja">
          <h3>Endereço da CPL</h3>
          <p>
            Endereço da loja: cadastre aqui o endereço
            físico da Central de Página e Literatura.
          </p>
        </div>
      )}

      <hr />

      <h3>Forma de pagamento</h3>

      <label>
        <input
          type="radio"
          name="pagamento"
          value="Pix"
          checked={pagamento === "Pix"}
          onChange={() => setPagamento("Pix")}
        />
        Pix
      </label>

      <label>
        <input
          type="radio"
          name="pagamento"
          value="Cartão"
          checked={pagamento === "Cartão"}
          onChange={() => setPagamento("Cartão")}
        />
        Cartão
      </label>

      <label>
        <input
          type="radio"
          name="pagamento"
          value="Dinheiro"
          checked={pagamento === "Dinheiro"}
          onChange={() => setPagamento("Dinheiro")}
        />
        Dinheiro
      </label>

      <button
        className="confirmar-pedido"
        onClick={confirmarCompra}
      >
        Confirmar pedido
      </button>

    </div>
  </div>
)}


  {livroSelecionado && (
  <DetalhesLivro
    livro={livroSelecionado}
    fechar={() => setLivroSelecionado(null)}
  />
)}
      </main>
    </div>
  );
}

export default Loja;
