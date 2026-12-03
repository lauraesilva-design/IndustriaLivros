
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Cadastrar cliente
export async function cadastrarCliente(req: Request, res: Response) {
  try {
    const { nome, email, telefone, endereco } = req.body;

    if (
      typeof nome !== "string" || !nome.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof telefone !== "string" || !telefone.trim() ||
      typeof endereco !== "string" || !endereco.trim()
    ) {
      return res.status(400).json({ erro: "Preencha todos os campos corretamente." });
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email.trim())) {
      return res.status(400).json({ erro: "E-mail inválido." });
    }

    const clienteExistente = await prisma.cliente.findUnique({
      where: { email: email.trim() }
    });

    if (clienteExistente) {
      return res.status(409).json({ erro: "Este e-mail já está cadastrado." });
    }

    const cliente = await prisma.cliente.create({
      data: {
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim(),
        endereco: endereco.trim()
      }
    });

    return res.status(201).json(cliente);
  } catch (erro) {
    console.error("Erro ao cadastrar cliente:", erro);
    return res.status(500).json({ erro: "Erro ao cadastrar cliente." });
  }
}

// Listar clientes
export async function listarClientes(req: Request, res: Response) {
  try {
    const clientes = await prisma.cliente.findMany();

    return res.json(clientes);
  } catch (erro) {
    console.error("Erro ao listar clientes:", erro);
    return res.status(500).json({ erro: "Erro ao listar clientes." });
  }
}

// Editar cliente
export async function editarCliente(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { nome, email, telefone, endereco } = req.body;

    const dados: {
      nome?: string;
      email?: string;
      telefone?: string;
      endereco?: string;
    } = {};

    if (nome !== undefined) {
      if (typeof nome !== "string" || !nome.trim()) {
        return res.status(400).json({ erro: "Nome inválido." });
      }
      dados.nome = nome.trim();
    }

    if (email !== undefined) {
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (typeof email !== "string" || !emailValido.test(email.trim())) {
        return res.status(400).json({ erro: "E-mail inválido." });
      }

      const emailExistente = await prisma.cliente.findFirst({
        where: {
          email: email.trim(),
          NOT: { id }
        }
      });

      if (emailExistente) {
        return res.status(409).json({ erro: "Este e-mail já está cadastrado." });
      }

      dados.email = email.trim();
    }

    if (telefone !== undefined) {
      if (typeof telefone !== "string" || !telefone.trim()) {
        return res.status(400).json({ erro: "Telefone inválido." });
      }
      dados.telefone = telefone.trim();
    }

    if (endereco !== undefined) {
      if (typeof endereco !== "string" || !endereco.trim()) {
        return res.status(400).json({ erro: "Endereço inválido." });
      }
      dados.endereco = endereco.trim();
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({ erro: "Informe algum dado para atualizar." });
    }

    const existe = await prisma.cliente.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Cliente não encontrado." });
    }

    const cliente = await prisma.cliente.update({
      where: { id },
      data: dados
    });

    return res.json(cliente);
  } catch (erro) {
    console.error("Erro ao editar cliente:", erro);
    return res.status(500).json({ erro: "Erro ao editar cliente." });
  }
}

// Excluir cliente
export async function excluirCliente(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const existe = await prisma.cliente.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Cliente não encontrado." });
    }

    await prisma.cliente.delete({
      where: { id }
    });

    return res.json({ mensagem: "Cliente excluído!" });
  } catch (erro) {
    console.error("Erro ao excluir cliente:", erro);
    return res.status(500).json({ erro: "Erro ao excluir cliente." });
  }
}
