
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Listar estoque
export async function listarEstoque(req: Request, res: Response) {
  try {
    const estoque = await prisma.estoque.findMany({
      include: {
        livro: true
      }
    });

    return res.json(estoque);
  } catch (erro) {
    console.error("Erro ao consultar estoque:", erro);
    return res.status(500).json({
      erro: "Erro ao consultar estoque."
    });
  }
}

// Cadastrar ou atualizar estoque
export async function atualizarEstoque(req: Request, res: Response) {
  try {
    const { livroId, quantidade } = req.body ?? {};

    if (
      livroId === undefined ||
      livroId === null ||
      livroId === ""
    ) {
      return res.status(400).json({
        erro: "ID do livro inválido."
      });
    }

    const idLivro = Number(livroId);

    if (!Number.isInteger(idLivro) || idLivro <= 0) {
      return res.status(400).json({
        erro: "ID do livro inválido."
      });
    }

    if (
      quantidade === undefined ||
      quantidade === null ||
      quantidade === "" ||
      !Number.isInteger(Number(quantidade)) ||
      Number(quantidade) < 0
    ) {
      return res.status(400).json({
        erro: "Quantidade inválida."
      });
    }

    const novaQuantidade = Number(quantidade);

    const livro = await prisma.livro.findUnique({
      where: { id: idLivro }
    });

    if (!livro) {
      return res.status(404).json({
        erro: "Livro não encontrado."
      });
    }

    const estoque = await prisma.estoque.upsert({
      where: {
        livroId: idLivro
      },
      update: {
        quantidade: novaQuantidade
      },
      create: {
        livroId: idLivro,
        quantidade: novaQuantidade,
        tipoMovimentacao: "Entrada"
      }
    });

    return res.json({
      mensagem: "Estoque atualizado com sucesso!",
      estoque
    });
  } catch (erro) {
    console.error("Erro ao atualizar estoque:", erro);
    return res.status(500).json({
      erro: "Erro ao atualizar estoque."
    });
  }
}
