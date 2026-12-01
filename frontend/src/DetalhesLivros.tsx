
import { useState } from "react";
import "./DetalhesLivros.css";

type Livro = {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  preco: number;
  estoque: number;
  images?: string;
  descricao?: string;
  imagens?: string[];
};

type Props = {
  livro: Livro;
  fechar: () => void;
};

function DetalhesLivro({ livro, fechar }: Props) {
  const imagensLivro =
    livro.imagens && livro.imagens.length > 0
      ? livro.imagens
      : livro.images
        ? [livro.images]
        : [];

  const [imagemAtual, setImagemAtual] = useState(0);

  return (
    <div className="detalhes-fundo">
      <div className="detalhes-container">

        <button className="detalhes-fechar" onClick={fechar}>
          ✕
        </button>

        <div className="detalhes-conteudo">

          <div className="galeria-livro">

            {imagensLivro.length > 0 ? (
              <img
                src={imagensLivro[imagemAtual]}
                alt={livro.titulo}
                className="imagem-principal"
              />
            ) : (
              <p>Imagem indisponível</p>
            )}

            <div className="miniaturas">
              {imagensLivro.map((imagem, index) => (
                <img
                  key={index}
                  src={imagem}
                  alt={`Foto ${index + 1}`}
                  onClick={() => setImagemAtual(index)}
                  className={
                    imagemAtual === index
                      ? "miniatura ativa"
                      : "miniatura"
                  }
                />
              ))}
            </div>

          </div>

          <div className="informacoes-livro">

            <span className="categoria-detalhe">
              CPL • LIVRARIA
            </span>

            <h1>{livro.titulo}</h1>

            <p><strong>Autor:</strong> {livro.autor}</p>
            <p><strong>Editora:</strong> {livro.editora}</p>

            <div className="descricao-livro">
              <h3>Sobre o livro</h3>
              <p>
                {livro.descricao ||
                  `Conheça ${livro.titulo}, uma obra de ${livro.autor}, publicada pela editora ${livro.editora}.`}
              </p>
            </div>

            <h2 className="preco-detalhe">
              {livro.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
              })}
            </h2>

            {livro.estoque > 0 ? (
              <div className="estoque-disponivel">
                <p>✓ Produto disponível</p>
                <strong>
                  {livro.estoque} unidades em estoque
                </strong>
              </div>
            ) : (
              <div className="estoque-esgotado">
                <p>Produto indisponível</p>
                <strong>
                  Este livro está sem estoque no momento.
                </strong>
              </div>
            )}

            <button
              className="botao-voltar-detalhes"
              onClick={fechar}
            >
              Voltar para a loja
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalhesLivro;
