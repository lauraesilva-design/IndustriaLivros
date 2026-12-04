
import type { Request, Response } from "express";
import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma.js";

// Cadastrar livro
export async function cadastrarLivro(req: Request, res: Response) {
  try {
    const { titulo, autor, editora, genero, preco, quantidade } = req.body ?? {};

    if (
      typeof titulo !== "string" || !titulo.trim() ||
      typeof autor !== "string" || !autor.trim() ||
      typeof editora !== "string" || !editora.trim() ||
      typeof genero !== "string" || !genero.trim() ||
      preco === undefined || preco === null || preco === "" ||
      !Number.isFinite(Number(preco)) || Number(preco) <= 0 ||
      quantidade === undefined || quantidade === null || quantidade === "" ||
      !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0
    ) {
      return res.status(400).json({
        erro: "Preencha os dados do livro corretamente."
      });
    }

    const livro = await prisma.livro.create({
      data: {
        titulo: titulo.trim(),
        autor: autor.trim(),
        editora: editora.trim(),
        genero: genero.trim(),
        preco: Number(preco),
        quantidade: Number(quantidade)
      }
    });

    return res.status(201).json(livro);
  } catch (erro) {
    console.error("Erro ao cadastrar livro:", erro);
    return res.status(500).json({ erro: "Erro ao cadastrar livro." });
  }
}

// Listar livros
export async function listarLivros(req: Request, res: Response) {
  try {
    const livros = await prisma.livro.findMany();
    return res.json(livros);
  } catch (erro) {
    console.error("Erro ao listar livros:", erro);
    return res.status(500).json({ erro: "Erro ao listar livros." });
  }
}

// Editar livro
export async function editarLivro(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { titulo, autor, editora, genero, preco, quantidade } = req.body ?? {};

    const data: Prisma.LivroUpdateInput = {};

    if (titulo !== undefined) {
      if (typeof titulo !== "string" || !titulo.trim()) {
        return res.status(400).json({ erro: "Título inválido." });
      }
      data.titulo = titulo.trim();
    }

    if (autor !== undefined) {
      if (typeof autor !== "string" || !autor.trim()) {
        return res.status(400).json({ erro: "Autor inválido." });
      }
      data.autor = autor.trim();
    }

    if (editora !== undefined) {
      if (typeof editora !== "string" || !editora.trim()) {
        return res.status(400).json({ erro: "Editora inválida." });
      }
      data.editora = editora.trim();
    }

    if (genero !== undefined) {
      if (typeof genero !== "string" || !genero.trim()) {
        return res.status(400).json({ erro: "Gênero inválido." });
      }
      data.genero = genero.trim();
    }

    if (preco !== undefined) {
      if (
        preco === null || preco === "" ||
        !Number.isFinite(Number(preco)) || Number(preco) <= 0
      ) {
        return res.status(400).json({ erro: "Preço inválido." });
      }
      data.preco = Number(preco);
    }

    if (quantidade !== undefined) {
      if (
        quantidade === null || quantidade === "" ||
        !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0
      ) {
        return res.status(400).json({ erro: "Quantidade inválida." });
      }
      data.quantidade = Number(quantidade);
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ erro: "Informe algum dado para atualizar." });
    }

    const livro = await prisma.livro.update({
      where: { id },
      data
    });

    return res.json(livro);
  } catch (erro) {
    if (
      typeof erro === "object" &&
      erro !== null &&
      "code" in erro &&
      erro.code === "P2025"
    ) {
      return res.status(404).json({ erro: "Livro não encontrado." });
    }

    console.error("Erro ao editar livro:", erro);
    return res.status(500).json({ erro: "Erro ao editar livro." });
  }
}

// Excluir livro
export async function excluirLivro(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const livro = await prisma.livro.findUnique({
      where: { id }
    });

    if (!livro) {
      return res.status(404).json({ erro: "Livro não encontrado." });
    }

    await prisma.$transaction(async (tx) => {
      await tx.estoque.deleteMany({
        where: { livroId: id }
      });

      await tx.livro.delete({
        where: { id }
      });
    });

    return res.json({ mensagem: "Livro excluído!" });
  } catch (erro) {
    console.error("Erro ao excluir livro:", erro);
    return res.status(500).json({ erro: "Erro ao excluir livro." });
  }
}
