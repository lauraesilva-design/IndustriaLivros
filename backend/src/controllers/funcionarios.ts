
import type { Response } from "express";
import type { AutenticadoRequest } from "./auths.js";
import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";

const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cargosPermitidos = ["Gerente", "Funcionário"];

// Cadastrar funcionário
export async function cadastrarFuncionario(req: AutenticadoRequest, res: Response) {
  try {
    const { nome, email, senha, telefone, cargo } = req.body;

    if (
      typeof nome !== "string" || !nome.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof senha !== "string" || !senha.trim() ||
      typeof telefone !== "string" || !telefone.trim() ||
      typeof cargo !== "string" || !cargo.trim()
    ) {
      return res.status(400).json({
        erro: "Preencha todos os campos corretamente."
      });
    }

    if (!emailValido.test(email.trim())) {
      return res.status(400).json({ erro: "E-mail inválido." });
    }

    if (!cargosPermitidos.includes(cargo.trim())) {
      return res.status(400).json({
        erro: "Cargo inválido. Utilize Gerente ou Funcionário."
      });
    }

    const emailExistente = await prisma.funcionario.findUnique({
      where: { email: email.trim() }
    });

    if (emailExistente) {
      return res.status(409).json({
        erro: "Este e-mail já está cadastrado."
      });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const funcionario = await prisma.funcionario.create({
      data: {
        nome: nome.trim(),
        email: email.trim(),
        senha: senhaCriptografada,
        telefone: telefone.trim(),
        cargo: cargo.trim()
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
    console.error("Erro ao cadastrar funcionário:", erro);
    return res.status(500).json({
      erro: "Erro ao cadastrar funcionário."
    });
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
    console.error("Erro ao listar funcionários:", erro);
    return res.status(500).json({
      erro: "Erro ao listar funcionários."
    });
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

    const existe = await prisma.funcionario.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({
        erro: "Funcionário não encontrado."
      });
    }

    const dadosAtualizados: {
      nome?: string;
      email?: string;
      senha?: string;
      telefone?: string;
      cargo?: string;
    } = {};

    if (nome !== undefined) {
      if (typeof nome !== "string" || !nome.trim()) {
        return res.status(400).json({ erro: "Nome inválido." });
      }
      dadosAtualizados.nome = nome.trim();
    }

    if (email !== undefined) {
      if (typeof email !== "string" || !emailValido.test(email.trim())) {
        return res.status(400).json({ erro: "E-mail inválido." });
      }

      const emailExistente = await prisma.funcionario.findFirst({
        where: {
          email: email.trim(),
          NOT: { id }
        }
      });

      if (emailExistente) {
        return res.status(409).json({
          erro: "Este e-mail já está cadastrado."
        });
      }

      dadosAtualizados.email = email.trim();
    }

    if (senha !== undefined) {
      if (typeof senha !== "string" || !senha.trim()) {
        return res.status(400).json({ erro: "Senha inválida." });
      }
      dadosAtualizados.senha = await bcrypt.hash(senha, 10);
    }

    if (telefone !== undefined) {
      if (typeof telefone !== "string" || !telefone.trim()) {
        return res.status(400).json({ erro: "Telefone inválido." });
      }
      dadosAtualizados.telefone = telefone.trim();
    }

    if (cargo !== undefined) {
      if (
        typeof cargo !== "string" ||
        !cargosPermitidos.includes(cargo.trim())
      ) {
        return res.status(400).json({
          erro: "Cargo inválido. Utilize Gerente ou Funcionário."
        });
      }

      dadosAtualizados.cargo = cargo.trim();
    }

    if (Object.keys(dadosAtualizados).length === 0) {
      return res.status(400).json({
        erro: "Informe algum dado para atualizar."
      });
    }

    const funcionario = await prisma.funcionario.update({
      where: { id },
      data: dadosAtualizados,
      select: {
        id: true,
        nome: true,
        email: true,
        telefone: true,
        cargo: true
      }
    });

    return res.json({
      mensagem: "Funcionário atualizado!",
      funcionario
    });
  } catch (erro) {
    console.error("Erro ao editar funcionário:", erro);
    return res.status(500).json({
      erro: "Erro ao editar funcionário."
    });
  }
}

// Excluir funcionário
export async function excluirFuncionario(req: AutenticadoRequest, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const existe = await prisma.funcionario.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({
        erro: "Funcionário não encontrado."
      });
    }

    await prisma.funcionario.delete({
      where: { id }
    });

    return res.json({ mensagem: "Funcionário excluído!" });
  } catch (erro) {
    console.error("Erro ao excluir funcionário:", erro);
    return res.status(500).json({
      erro: "Erro ao excluir funcionário."
    });
  }
}

// Mostrar dados do funcionário logado
export async function mostrarMeusDados(req: AutenticadoRequest, res: Response) {
  try {
    const id = req.funcionarioId;

    if (!id) {
      return res.status(401).json({
        erro: "Funcionário não autenticado."
      });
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
      return res.status(404).json({
        erro: "Funcionário não encontrado."
      });
    }

    return res.json(funcionario);
  } catch (erro) {
    console.error("Erro ao buscar seus dados:", erro);
    return res.status(500).json({
      erro: "Erro ao buscar seus dados."
    });
  }
}

// Editar dados do funcionário logado
export async function editarMeusDados(req: AutenticadoRequest, res: Response) {
  try {
    const id = req.funcionarioId;

    if (!id) {
      return res.status(401).json({
        erro: "Funcionário não autenticado."
      });
    }

    const { nome, email, telefone, senha } = req.body;

    const dados: {
      nome?: string;
      email?: string;
      telefone?: string;
      senha?: string;
    } = {};

    if (nome !== undefined) {
      if (typeof nome !== "string" || !nome.trim()) {
        return res.status(400).json({ erro: "Nome inválido." });
      }
      dados.nome = nome.trim();
    }

    if (email !== undefined) {
      if (typeof email !== "string" || !emailValido.test(email.trim())) {
        return res.status(400).json({ erro: "E-mail inválido." });
      }

      const emailExistente = await prisma.funcionario.findFirst({
        where: {
          email: email.trim(),
          NOT: { id }
        }
      });

      if (emailExistente) {
        return res.status(409).json({
          erro: "Este e-mail já está cadastrado."
        });
      }

      dados.email = email.trim();
    }

    if (telefone !== undefined) {
      if (typeof telefone !== "string" || !telefone.trim()) {
        return res.status(400).json({ erro: "Telefone inválido." });
      }
      dados.telefone = telefone.trim();
    }

    if (senha !== undefined) {
      if (typeof senha !== "string" || !senha.trim()) {
        return res.status(400).json({ erro: "Senha inválida." });
      }
      dados.senha = await bcrypt.hash(senha, 10);
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({
        erro: "Informe algum dado para atualizar."
      });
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
    console.error("Erro ao atualizar seus dados:", erro);
    return res.status(500).json({
      erro: "Erro ao atualizar seus dados."
    });
  }
}
