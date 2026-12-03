
import type { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

// Tipo de requisição com o ID do funcionário autenticado
export interface AutenticadoRequest extends Request {
  funcionarioId?: number;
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
      return res.status(400).json({
        erro: "Informe email e senha."
      });
    }

    const segredo = process.env.JWT_SECRET;

    if (!segredo) {
      console.error("JWT_SECRET não definido no .env");
      return res.status(500).json({
        erro: "Erro de configuração do servidor."
      });
    }

    const funcionario = await prisma.funcionario.findUnique({
      where: { email: email.trim() }
    });

    if (!funcionario) {
      return res.status(401).json({
        erro: "Email ou senha inválidos."
      });
    }

    const senhaCorreta = await bcrypt.compare(
      senha,
      funcionario.senha
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        erro: "Email ou senha inválidos."
      });
    }

    const token = jwt.sign(
      {
        id: funcionario.id,
        email: funcionario.email,
        cargo: funcionario.cargo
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

    return res.status(500).json({
      erro: "Erro ao fazer login."
    });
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
      return res.status(401).json({
        erro: "Token não informado."
      });
    }

    const token = cabecalho.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        erro: "Token não informado."
      });
    }

    const segredo = process.env.JWT_SECRET;

    if (!segredo) {
      console.error("JWT_SECRET não definido no .env");

      return res.status(500).json({
        erro: "Erro de configuração do servidor."
      });
    }

    const dados = jwt.verify(token, segredo);

    if (
      typeof dados === "string" ||
      typeof dados.id !== "number" ||
      !Number.isInteger(dados.id) ||
      dados.id <= 0
    ) {
      return res.status(401).json({
        erro: "Token inválido."
      });
    }

    req.funcionarioId = dados.id;

    return next();
  } catch (erro) {
    return res.status(401).json({
      erro: "Token inválido ou expirado."
    });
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
      return res.status(401).json({
        erro: "Funcionário não autenticado."
      });
    }

    const funcionario = await prisma.funcionario.findUnique({
      where: { id },
      select: { cargo: true }
    });

    if (!funcionario) {
      return res.status(401).json({
        erro: "Funcionário não encontrado."
      });
    }

    if (funcionario.cargo !== "Gerente") {
      return res.status(403).json({
        erro: "Acesso permitido somente para Gerentes."
      });
    }

    return next();
  } catch (erro) {
    console.error("Erro ao verificar cargo:", erro);

    return res.status(500).json({
      erro: "Erro ao verificar permissão."
    });
  }
}
