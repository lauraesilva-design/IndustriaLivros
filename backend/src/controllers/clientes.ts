
import type { Request, Response } from "express";
import type { ClienteAutenticadoRequest } from "./auths.js";
import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";

// Cadastrar cliente
export async function cadastrarCliente(req: Request, res: Response) {
  try {
    const { nome, email, senha, telefone, endereco } = req.body ?? {};

    if (
      typeof nome !== "string" || !nome.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof senha !== "string" || senha.length < 6 ||
      typeof telefone !== "string" || !telefone.trim() ||
      typeof endereco !== "string" || !endereco.trim()
    ) {
      return res.status(400).json({
        erro: "Preencha todos os campos corretamente. A senha deve ter pelo menos 6 caracteres."
      });
    }

    const emailLimpo = email.trim().toLowerCase();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(emailLimpo)) {
      return res.status(400).json({ erro: "E-mail inválido." });
    }

    const clienteExistente = await prisma.cliente.findUnique({
      where: { email: emailLimpo }
    });

    if (clienteExistente) {
      return res.status(409).json({
        erro: "Este e-mail já está cadastrado."
      });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const cliente = await prisma.cliente.create({
      data: {
        nome: nome.trim(),
        email: emailLimpo,
        senha: senhaCriptografada,
        telefone: telefone.trim(),
        endereco: endereco.trim()
      },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true
      }
    });

    return res.status(201).json({
      mensagem: "Cliente cadastrado com sucesso!",
      cliente
    });

  } catch (erro) {
    console.error("Erro ao cadastrar cliente:", erro);
    return res.status(500).json({
      erro: "Erro ao cadastrar cliente."
    });
  }
}

// Listar clientes
export async function listarClientes(req: Request, res: Response) {
  try {
    const clientes = await prisma.cliente.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true
      }
    });

    return res.json(clientes);

  } catch (erro) {
    console.error("Erro ao listar clientes:", erro);
    return res.status(500).json({
      erro: "Erro ao listar clientes."
    });
  }
}

// Editar cliente pelo ID (uso administrativo)
export async function editarCliente(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { nome, email, senha, telefone, endereco } = req.body ?? {};

    const dados: {
      nome?: string;
      email?: string;
      senha?: string;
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
      const emailLimpo =
        typeof email === "string" ? email.trim().toLowerCase() : "";

      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailValido.test(emailLimpo)) {
        return res.status(400).json({ erro: "E-mail inválido." });
      }

      const emailExistente = await prisma.cliente.findFirst({
        where: {
          email: emailLimpo,
          NOT: { id }
        }
      });

      if (emailExistente) {
        return res.status(409).json({
          erro: "Este e-mail já está cadastrado."
        });
      }

      dados.email = emailLimpo;
    }

    if (senha !== undefined) {
      if (typeof senha !== "string" || senha.length < 6) {
        return res.status(400).json({
          erro: "A senha deve ter pelo menos 6 caracteres."
        });
      }

      dados.senha = await bcrypt.hash(senha, 10);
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
      return res.status(400).json({
        erro: "Informe algum dado para atualizar."
      });
    }

    const existe = await prisma.cliente.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({
        erro: "Cliente não encontrado."
      });
    }

    const cliente = await prisma.cliente.update({
      where: { id },
      data: dados,
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true
      }
    });

    return res.json({
      mensagem: "Cliente atualizado com sucesso!",
      cliente
    });

  } catch (erro) {
    console.error("Erro ao editar cliente:", erro);
    return res.status(500).json({
      erro: "Erro ao editar cliente."
    });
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
      return res.status(404).json({
        erro: "Cliente não encontrado."
      });
    }

    await prisma.cliente.delete({
      where: { id }
    });

    return res.json({
      mensagem: "Cliente excluído com sucesso!"
    });

  } catch (erro) {
    console.error("Erro ao excluir cliente:", erro);
    return res.status(500).json({
      erro: "Erro ao excluir cliente."
    });
  }
}

// Buscar perfil da cliente logada
export async function meuPerfilCliente(
  req: ClienteAutenticadoRequest,
  res: Response
) {
  try {
    const clienteId = req.clienteId;

    if (!clienteId) {
      return res.status(401).json({ erro: "Cliente não autenticado." });
    }

    const cliente = await prisma.cliente.findUnique({
      where: { id: clienteId },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true
      }
    });

    if (!cliente) {
      return res.status(404).json({ erro: "Cliente não encontrado." });
    }

    return res.json(cliente);

  } catch (erro) {
    console.error("Erro ao buscar perfil:", erro);
    return res.status(500).json({
      erro: "Erro ao buscar perfil."
    });
  }
}

// Atualizar perfil da cliente logada
export async function atualizarMeuPerfilCliente(
  req: ClienteAutenticadoRequest,
  res: Response
) {
  try {
    const clienteId = req.clienteId;

    if (!clienteId) {
      return res.status(401).json({ erro: "Cliente não autenticado." });
    }

    const { nome, email, telefone, endereco } = req.body ?? {};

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
      const emailLimpo =
        typeof email === "string" ? email.trim().toLowerCase() : "";

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
        return res.status(400).json({ erro: "E-mail inválido." });
      }

      const emailExistente = await prisma.cliente.findFirst({
        where: {
          email: emailLimpo,
          NOT: { id: clienteId }
        }
      });

      if (emailExistente) {
        return res.status(409).json({
          erro: "Este e-mail já está cadastrado."
        });
      }

      dados.email = emailLimpo;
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
      return res.status(400).json({
        erro: "Informe algum dado para atualizar."
      });
    }

    const cliente = await prisma.cliente.update({
      where: { id: clienteId },
      data: dados,
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        endereco: true
      }
    });

    return res.json({
      mensagem: "Perfil atualizado com sucesso!",
      cliente
    });

  } catch (erro) {
    console.error("Erro ao atualizar perfil:", erro);
    return res.status(500).json({
      erro: "Erro ao atualizar perfil."
    });
  }
}
