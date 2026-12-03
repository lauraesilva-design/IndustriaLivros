
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Cadastrar entrega
export async function cadastrarEntrega(req: Request, res: Response) {
  try {
    const { pedidoId, endereco, dataEntrega, status } = req.body ?? {};

    const idPedido = Number(pedidoId);

    if (
      pedidoId === undefined ||
      pedidoId === null ||
      pedidoId === "" ||
      !Number.isInteger(idPedido) ||
      idPedido <= 0
    ) {
      return res.status(400).json({ erro: "Pedido inválido." });
    }

    if (typeof endereco !== "string" || !endereco.trim()) {
      return res.status(400).json({ erro: "Endereço obrigatório." });
    }

    if (
      typeof dataEntrega !== "string" ||
      !dataEntrega.trim() ||
      isNaN(new Date(dataEntrega).getTime())
    ) {
      return res.status(400).json({ erro: "Data de entrega inválida." });
    }

    if (status !== undefined && (typeof status !== "string" || !status.trim())) {
      return res.status(400).json({ erro: "Status inválido." });
    }

    const pedido = await prisma.pedido.findUnique({
      where: { id: idPedido }
    });

    if (!pedido) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }

    const entrega = await prisma.entrega.create({
      data: {
        pedidoId: idPedido,
        endereco: endereco.trim(),
        dataEntrega: new Date(dataEntrega),
        status: status === undefined ? "Pendente" : status.trim()
      }
    });

    return res.status(201).json(entrega);
  } catch (erro) {
    console.error("Erro ao cadastrar entrega:", erro);
    return res.status(500).json({ erro: "Erro ao cadastrar entrega." });
  }
}

// Listar entregas
export async function listarEntregas(req: Request, res: Response) {
  try {
    const entregas = await prisma.entrega.findMany({
      include: {
        pedido: true
      }
    });

    return res.json(entregas);
  } catch (erro) {
    console.error("Erro ao listar entregas:", erro);
    return res.status(500).json({ erro: "Erro ao listar entregas." });
  }
}

// Atualizar entrega
export async function atualizarEntrega(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { pedidoId, endereco, dataEntrega, status } = req.body ?? {};

    const dados: {
      pedidoId?: number;
      endereco?: string;
      dataEntrega?: Date;
      status?: string;
    } = {};

    if (pedidoId !== undefined) {
      const idPedido = Number(pedidoId);

      if (
        pedidoId === null ||
        pedidoId === "" ||
        !Number.isInteger(idPedido) ||
        idPedido <= 0
      ) {
        return res.status(400).json({ erro: "Pedido inválido." });
      }

      const pedido = await prisma.pedido.findUnique({
        where: { id: idPedido }
      });

      if (!pedido) {
        return res.status(404).json({ erro: "Pedido não encontrado." });
      }

      dados.pedidoId = idPedido;
    }

    if (endereco !== undefined) {
      if (typeof endereco !== "string" || !endereco.trim()) {
        return res.status(400).json({ erro: "Endereço inválido." });
      }

      dados.endereco = endereco.trim();
    }

    if (dataEntrega !== undefined) {
      if (
        typeof dataEntrega !== "string" ||
        !dataEntrega.trim() ||
        isNaN(new Date(dataEntrega).getTime())
      ) {
        return res.status(400).json({ erro: "Data de entrega inválida." });
      }

      dados.dataEntrega = new Date(dataEntrega);
    }

    if (status !== undefined) {
      if (typeof status !== "string" || !status.trim()) {
        return res.status(400).json({ erro: "Status inválido." });
      }

      dados.status = status.trim();
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({
        erro: "Informe algum dado para atualizar."
      });
    }

    const existe = await prisma.entrega.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Entrega não encontrada." });
    }

    const entrega = await prisma.entrega.update({
      where: { id },
      data: dados
    });

    return res.json(entrega);
  } catch (erro) {
    console.error("Erro ao atualizar entrega:", erro);
    return res.status(500).json({ erro: "Erro ao atualizar entrega." });
  }
}

// Excluir entrega
export async function excluirEntrega(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const existe = await prisma.entrega.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Entrega não encontrada." });
    }

    await prisma.entrega.delete({
      where: { id }
    });

    return res.json({ mensagem: "Entrega excluída!" });
  } catch (erro) {
    console.error("Erro ao excluir entrega:", erro);
    return res.status(500).json({ erro: "Erro ao excluir entrega." });
  }
}
