
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";

// Registrar venda
export async function cadastrarVenda(req: Request, res: Response) {
  try {
    const { pedidoId, valor } = req.body ?? {};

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

    if (
      valor === undefined ||
      valor === null ||
      valor === "" ||
      !Number.isFinite(Number(valor)) ||
      Number(valor) <= 0
    ) {
      return res.status(400).json({ erro: "Valor da venda inválido." });
    }

    const pedido = await prisma.pedido.findUnique({
      where: { id: idPedido }
    });

    if (!pedido) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }

    const vendaExistente = await prisma.venda.findUnique({
      where: { pedidoId: idPedido }
    });

    if (vendaExistente) {
      return res.status(409).json({
        erro: "Esse pedido já possui uma venda."
      });
    }

    const venda = await prisma.venda.create({
      data: {
        pedidoId: idPedido,
        valor: Number(valor)
      }
    });

    return res.status(201).json(venda);
  } catch (erro) {
    console.error("Erro ao registrar venda:", erro);
    return res.status(500).json({ erro: "Erro ao registrar venda." });
  }
}

// Listar vendas
export async function listarVendas(req: Request, res: Response) {
  try {
    const vendas = await prisma.venda.findMany({
      include: {
        pedido: true
      }
    });

    return res.json(vendas);
  } catch (erro) {
    console.error("Erro ao listar vendas:", erro);
    return res.status(500).json({ erro: "Erro ao listar vendas." });
  }
}

// Excluir venda
export async function excluirVenda(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const existe = await prisma.venda.findUnique({
      where: { id }
    });

    if (!existe) {
      return res.status(404).json({ erro: "Venda não encontrada." });
    }

    await prisma.venda.delete({
      where: { id }
    });

    return res.json({ mensagem: "Venda excluída!" });
  } catch (erro) {
    console.error("Erro ao excluir venda:", erro);
    return res.status(500).json({ erro: "Erro ao excluir venda." });
  }
}
