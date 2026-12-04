
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Cadastrar pedido
export async function cadastrarPedido(req: Request, res: Response) {
  try {
    const { clienteId, valorTotal, status } = req.body ?? {};

    const idCliente = Number(clienteId);

    if (
      clienteId === undefined ||
      clienteId === null ||
      clienteId === "" ||
      !Number.isInteger(idCliente) ||
      idCliente <= 0
    ) {
      return res.status(400).json({ erro: "Cliente inválido." });
    }

    if (
      valorTotal === undefined ||
      valorTotal === null ||
      valorTotal === "" ||
      !Number.isFinite(Number(valorTotal)) ||
      Number(valorTotal) <= 0
    ) {
      return res.status(400).json({ erro: "Valor total inválido." });
    }

    if (status !== undefined && (typeof status !== "string" || !status.trim())) {
      return res.status(400).json({ erro: "Status inválido." });
    }

    const cliente = await prisma.cliente.findUnique({
      where: { id: idCliente }
    });

    if (!cliente) {
      return res.status(404).json({ erro: "Cliente não encontrado." });
    }

    const pedido = await prisma.pedido.create({
      data: {
        clienteId: idCliente,
        valorTotal: Number(valorTotal),
        status: status === undefined ? "Pendente" : status.trim()
      }
    });

    return res.status(201).json(pedido);
  } catch (erro) {
    console.error("Erro ao cadastrar pedido:", erro);
    return res.status(500).json({ erro: "Erro ao cadastrar pedido." });
  }
}

// Listar pedidos
export async function listarPedidos(req: Request, res: Response) {
  try {
    const pedidos = await prisma.pedido.findMany({
      include: {
        cliente: true
      }
    });

    return res.json(pedidos);
  } catch (erro) {
    console.error("Erro ao listar pedidos:", erro);
    return res.status(500).json({ erro: "Erro ao listar pedidos." });
  }
}

// Atualizar pedido
export async function atualizarPedido(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const { clienteId, valorTotal, status } = req.body ?? {};

    const dados: {
      clienteId?: number;
      valorTotal?: number;
      status?: string;
    } = {};

    if (clienteId !== undefined) {
      const idCliente = Number(clienteId);

      if (
        clienteId === null ||
        clienteId === "" ||
        !Number.isInteger(idCliente) ||
        idCliente <= 0
      ) {
        return res.status(400).json({ erro: "Cliente inválido." });
      }

      const cliente = await prisma.cliente.findUnique({
        where: { id: idCliente }
      });

      if (!cliente) {
        return res.status(404).json({ erro: "Cliente não encontrado." });
      }

      dados.clienteId = idCliente;
    }

    if (valorTotal !== undefined) {
      if (
        valorTotal === null ||
        valorTotal === "" ||
        !Number.isFinite(Number(valorTotal)) ||
        Number(valorTotal) <= 0
      ) {
        return res.status(400).json({ erro: "Valor total inválido." });
      }

      dados.valorTotal = Number(valorTotal);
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

    const existe = await prisma.pedido.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }

    const pedido = await prisma.pedido.update({
      where: { id },
      data: dados
    });

    return res.json(pedido);
  } catch (erro) {
    console.error("Erro ao atualizar pedido:", erro);
    return res.status(500).json({ erro: "Erro ao atualizar pedido." });
  }
}

// Excluir pedido
export async function excluirPedido(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const existe = await prisma.pedido.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }

    await prisma.pedido.delete({
      where: { id }
    });

    return res.json({ mensagem: "Pedido excluído!" });
  } catch (erro) {
    console.error("Erro ao excluir pedido:", erro);
    return res.status(500).json({ erro: "Erro ao excluir pedido." });
  }
}
