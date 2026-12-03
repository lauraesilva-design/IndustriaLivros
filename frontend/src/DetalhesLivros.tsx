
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
  imagens?: string[];
  descricao?: string;
};

type Props = {
  livro: Livro;
  fechar: () => void;
};

function DetalhesLivro({ livro, fechar }: Props) {
  const [imagemAtual, setImagemAtual] = useState(0);

  const imagens = livro.imagens?.length
    ? livro.imagens
    : livro.images
      ? [livro.images]
      : [];

  return (
    <div className="detalhes-fundo">
      <div className="detalhes-container">

        <button
          className="detalhes-fechar"
          onClick={fechar}
        >
          ✕
        </button>

        <div className="detalhes-conteudo">

          {/* GALERIA DE FOTOS */}
          <div className="galeria-livro">

            {imagens.length > 0 && (
              <img
                src={imagens[imagemAtual]}
                alt={livro.titulo}
                className="imagem-principal"
              />
            )}

            <div className="miniaturas">
              {imagens.map((imagem, index) => (
                <img
                  key={index}
                  src={imagem}
                  alt={`Foto ${index + 1} de ${livro.titulo}`}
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

          {/* INFORMAÇÕES */}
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
                  "Confira todos os detalhes desta obra e conheça sua história."}
              </p>
            </div>

            <div className="detalhes-extra">
              <p><strong>Categoria:</strong> Romance</p>
              <p><strong>Formato:</strong> Livro físico</p>
              <p><strong>Idioma:</strong> Português</p>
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
