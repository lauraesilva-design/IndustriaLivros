
import { Router } from "express";

import {
  login,
  loginCliente,
  autenticar,
  autenticarCliente,
  apenasGerente
} from "./controllers/auths.js";

import {
  cadastrarCliente,
  listarClientes,
  editarCliente,
  excluirCliente,
  meuPerfilCliente,
  atualizarMeuPerfilCliente
} from "./controllers/clientes.js";

import {
  cadastrarEntrega,
  listarEntregas,
  atualizarEntrega,
  excluirEntrega
} from "./controllers/entrega.js";

import {
  listarEstoque,
  atualizarEstoque
} from "./controllers/estoque.js";

import {
  cadastrarFuncionario,
  listarFuncionarios,
  editarFuncionario,
  excluirFuncionario,
  mostrarMeusDados,
  editarMeusDados
} from "./controllers/funcionarios.js";

import {
  cadastrarLivro,
  listarLivros,
  editarLivro,
  excluirLivro
} from "./controllers/livros.js";

import {
  cadastrarPedido,
  listarPedidos,
  atualizarPedido,
  excluirPedido
} from "./controllers/pedido.js";

import {
  cadastrarVenda,
  listarVendas,
  excluirVenda
} from "./controllers/venda.js";

const router = Router();

// AUTENTICAÇÃO
router.post("/login", login);
router.post("/login-cliente", loginCliente);

// CLIENTES
router.post("/clientes", cadastrarCliente);

router.get("/clientes/me", autenticarCliente, meuPerfilCliente);
router.put("/clientes/me", autenticarCliente, atualizarMeuPerfilCliente);

router.get("/clientes", autenticar, listarClientes);
router.put("/clientes/:id", autenticar, editarCliente);
router.delete("/clientes/:id", autenticar, excluirCliente);

// ENTREGAS
router.post("/entregas", autenticar, cadastrarEntrega);
router.get("/entregas", autenticar, listarEntregas);
router.put("/entregas/:id", autenticar, atualizarEntrega);
router.delete("/entregas/:id", autenticar, excluirEntrega);

// ESTOQUE
router.get("/estoque", autenticar, listarEstoque);
router.put("/estoque", autenticar, atualizarEstoque);

// FUNCIONÁRIOS
router.get("/funcionarios/me", autenticar, mostrarMeusDados);
router.put("/funcionarios/me", autenticar, editarMeusDados);

router.post("/funcionarios", autenticar, apenasGerente, cadastrarFuncionario);
router.get("/funcionarios", autenticar, apenasGerente, listarFuncionarios);
router.put("/funcionarios/:id", autenticar, apenasGerente, editarFuncionario);
router.delete("/funcionarios/:id", autenticar, apenasGerente, excluirFuncionario);

// LIVROS
router.post("/livros", autenticar, cadastrarLivro);
router.get("/livros", autenticar, listarLivros);
router.put("/livros/:id", autenticar, editarLivro);
router.delete("/livros/:id", autenticar, excluirLivro);

// PEDIDOS
router.post("/pedidos", autenticar, cadastrarPedido);
router.get("/pedidos", autenticar, listarPedidos);
router.put("/pedidos/:id", autenticar, atualizarPedido);
router.delete("/pedidos/:id", autenticar, excluirPedido);

// VENDAS
router.post("/vendas", autenticar, cadastrarVenda);
router.get("/vendas", autenticar, listarVendas);
router.delete("/vendas/:id", autenticar, excluirVenda);

export default router;
