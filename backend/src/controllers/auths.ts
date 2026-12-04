
import type { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

// FUNCIONÁRIOS
export interface AutenticadoRequest extends Request {
  funcionarioId?: number;
}

// CLIENTES
export interface ClienteAutenticadoRequest extends Request {
  clienteId?: number;
}

// LOGIN DO FUNCIONÁRIO
export async function login(req: Request, res: Response) {
  try {
    const { email, senha } = req.body ?? {};

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof senha !== "string" ||
      !senha.trim()
    ) {
      return res.status(400).json({ erro: "Informe email e senha." });
    }

    const segredo = process.env.JWT_SECRET;

    if (!segredo) {
      return res.status(500).json({ erro: "Erro de configuração do servidor." });
    }

    const funcionario = await prisma.funcionario.findUnique({
      where: { email: email.trim() }
    });

    if (!funcionario || !(await bcrypt.compare(senha, funcionario.senha))) {
      return res.status(401).json({ erro: "Email ou senha inválidos." });
    }

    const token = jwt.sign(
      {
        id: funcionario.id,
        email: funcionario.email,
        cargo: funcionario.cargo,
        tipo: "funcionario"
      },
      segredo,
      { expiresIn: "1d" }
    );

    return res.json({
      mensagem: "Login realizado com sucesso!",
      token,
      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
        email: funcionario.email,
        cargo: funcionario.cargo
      }
    });
  } catch (erro) {
    console.error("Erro ao fazer login:", erro);
    return res.status(500).json({ erro: "Erro ao fazer login." });
  }
}

// LOGIN DO CLIENTE
export async function loginCliente(req: Request, res: Response) {
  try {
    const { email, senha } = req.body ?? {};

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof senha !== "string" ||
      !senha.trim()
    ) {
      return res.status(400).json({ erro: "Informe email e senha." });
    }

    const segredo = process.env.JWT_SECRET;

    if (!segredo) {
      return res.status(500).json({ erro: "Erro de configuração do servidor." });
    }

    const cliente = await prisma.cliente.findUnique({
      where: { email: email.trim() }
    });

    if (
      !cliente ||
      !cliente.senha ||
      !(await bcrypt.compare(senha, cliente.senha))
    ) {
      return res.status(401).json({ erro: "Email ou senha inválidos." });
    }

    const token = jwt.sign(
      {
        id: cliente.id,
        email: cliente.email,
        tipo: "cliente"
      },
      segredo,
      { expiresIn: "1d" }
    );

    return res.json({
      mensagem: "Login realizado com sucesso!",
      token,
      cliente: {
        id: cliente.id,
        nome: cliente.nome,
        email: cliente.email,
        telefone: cliente.telefone,
        endereco: cliente.endereco
      }
    });
  } catch (erro) {
    console.error("Erro ao fazer login do cliente:", erro);
    return res.status(500).json({ erro: "Erro ao fazer login." });
  }
}

// AUTENTICAÇÃO DO FUNCIONÁRIO
export function autenticar(
  req: AutenticadoRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const cabecalho = req.headers.authorization;

    if (!cabecalho || !cabecalho.startsWith("Bearer ")) {
      return res.status(401).json({ erro: "Token não informado." });
    }

    const segredo = process.env.JWT_SECRET;
    if (!segredo) {
      return res.status(500).json({ erro: "Erro de configuração do servidor." });
    }

    const dados = jwt.verify(cabecalho.slice(7).trim(), segredo);

    if (
      typeof dados === "string" ||
      dados.tipo !== "funcionario" ||
      typeof dados.id !== "number" ||
      !Number.isInteger(dados.id) ||
      dados.id <= 0
    ) {
      return res.status(401).json({ erro: "Token inválido." });
    }

    req.funcionarioId = dados.id;
    return next();
  } catch {
    return res.status(401).json({ erro: "Token inválido ou expirado." });
  }
}

// AUTENTICAÇÃO DO CLIENTE
export function autenticarCliente(
  req: ClienteAutenticadoRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const cabecalho = req.headers.authorization;

    if (!cabecalho || !cabecalho.startsWith("Bearer ")) {
      return res.status(401).json({ erro: "Token não informado." });
    }

    const segredo = process.env.JWT_SECRET;
    if (!segredo) {
      return res.status(500).json({ erro: "Erro de configuração do servidor." });
    }

    const dados = jwt.verify(cabecalho.slice(7).trim(), segredo);

    if (
      typeof dados === "string" ||
      dados.tipo !== "cliente" ||
      typeof dados.id !== "number" ||
      !Number.isInteger(dados.id) ||
      dados.id <= 0
    ) {
      return res.status(401).json({ erro: "Token inválido." });
    }

    req.clienteId = dados.id;
    return next();
  } catch {
    return res.status(401).json({ erro: "Token inválido ou expirado." });
  }
}

// VERIFICAR SE O FUNCIONÁRIO É GERENTE
export async function apenasGerente(
  req: AutenticadoRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const id = req.funcionarioId;

    if (!id) {
      return res.status(401).json({ erro: "Funcionário não autenticado." });
    }

    const funcionario = await prisma.funcionario.findUnique({
      where: { id },
      select: { cargo: true }
    });

    if (!funcionario) {
      return res.status(401).json({ erro: "Funcionário não encontrado." });
    }

    if (funcionario.cargo !== "Gerente") {
      return res.status(403).json({
        erro: "Acesso permitido somente para Gerentes."
      });
    }

    return next();
  } catch (erro) {
    console.error("Erro ao verificar cargo:", erro);
    return res.status(500).json({ erro: "Erro ao verificar permissão." });
  }
}
