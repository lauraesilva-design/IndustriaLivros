
import type { Response } from "express";
import type { AutenticadoRequest } from "./auths.js";
import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";

// Cadastrar funcionário
export async function cadastrarFuncionario(req: AutenticadoRequest, res: Response) {
  try {
    const { nome, email, senha, telefone, cargo } = req.body;

    if (!nome || !email || !senha || !telefone || !cargo) {
      return res.status(400).json({ erro: "Preencha todos os campos." });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const funcionario = await prisma.funcionario.create({
      data: {
        nome,
        email,
        senha: senhaCriptografada,
        telefone,
        cargo
      }
    });

    return res.status(201).json({
      mensagem: "Funcionário cadastrado!",
      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
        email: funcionario.email,
        cargo: funcionario.cargo
      }
    });
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao cadastrar funcionário." });
  }
}

// Listar funcionários
export async function listarFuncionarios(req: AutenticadoRequest, res: Response) {
  try {
    const funcionarios = await prisma.funcionario.findMany({
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        cargo: true
      }
    });

    return res.json(funcionarios);
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao listar funcionários." });
  }
}

// Editar funcionário pelo ID
export async function editarFuncionario(req: AutenticadoRequest, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { nome, email, senha, telefone, cargo } = req.body;

    const dadosAtualizados: any = {
      nome,
      email,
      telefone,
      cargo
    };

    if (senha) {
      dadosAtualizados.senha = await bcrypt.hash(senha, 10);
    }

    const funcionario = await prisma.funcionario.update({
      where: { id },
      data: dadosAtualizados
    });

    return res.json({
      mensagem: "Funcionário atualizado!",
      funcionario: {
        id: funcionario.id,
        nome: funcionario.nome,
        email: funcionario.email,
        telefone: funcionario.telefone,
        cargo: funcionario.cargo
      }
    });
  } catch (erro) {
    console.error("Erro ao editar funcionário:", erro);
    return res.status(500).json({ erro: "Erro ao editar funcionário." });
  }
}

// Excluir funcionário
export async function excluirFuncionario(req: AutenticadoRequest, res: Response) {
  try {
    const id = Number(req.params.id);

    await prisma.funcionario.delete({
      where: { id }
    });

    return res.json({ mensagem: "Funcionário excluído!" });
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao excluir funcionário." });
  }
}

// Mostrar dados do funcionário logado
export async function mostrarMeusDados(req: AutenticadoRequest, res: Response) {
  try {
    const id = req.funcionarioId;

    if (!id) {
      return res.status(401).json({ erro: "Funcionário não autenticado." });
    }

    const funcionario = await prisma.funcionario.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        cargo: true
      }
    });

    if (!funcionario) {
      return res.status(404).json({ erro: "Funcionário não encontrado." });
    }

    return res.json(funcionario);
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao buscar seus dados." });
  }
}

// Editar dados do funcionário logado
export async function editarMeusDados(req: AutenticadoRequest, res: Response) {
  try {
    const id = req.funcionarioId;

    if (!id) {
      return res.status(401).json({ erro: "Funcionário não autenticado." });
    }

    const { nome, email, telefone, senha } = req.body;

    const dados: {
      nome?: string;
      email?: string;
      telefone?: string;
      senha?: string;
    } = {};

    if (nome !== undefined) dados.nome = nome;
    if (email !== undefined) dados.email = email;
    if (telefone !== undefined) dados.telefone = telefone;

    if (senha !== undefined && senha.trim() !== "") {
      dados.senha = await bcrypt.hash(senha, 10);
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({ erro: "Informe algum dado para atualizar." });
    }

    const funcionario = await prisma.funcionario.update({
      where: { id },
      data: dados,
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        cargo: true
      }
    });

    return res.json({
      mensagem: "Seus dados foram atualizados!",
      funcionario
    });
  } catch (erro) {
    return res.status(500).json({ erro: "Erro ao atualizar seus dados." });
  }
}
