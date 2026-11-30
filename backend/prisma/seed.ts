
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando o seed...");

  // SENHA DOS FUNCIONÁRIOS
  const senhaCriptografada = await bcrypt.hash("password", 10);

  // FUNCIONÁRIOS
  const funcionarios = [
    {
      nome: "Ana Silva",
      email: "ana@cpl.com",
      telefone: "(41) 99999-1111",
      cargo: "Gerente"
    },
    {
      nome: "Pedro Santos",
      email: "pedro@cpl.com",
      telefone: "(41) 99999-2222",
      cargo: "Atendente"
    },
    {
      nome: "Maria Oliveira",
      email: "maria@cpl.com",
      telefone: "(41) 99999-3333",
      cargo: "Atendente"
    }
  ];

  for (const funcionario of funcionarios) {
    await prisma.funcionario.upsert({
      where: { email: funcionario.email },
      update: {
        ...funcionario,
        senha: senhaCriptografada
      },
      create: {
        ...funcionario,
        senha: senhaCriptografada
      }
    });
  }

  // CLIENTES
  const clientesDados = [
    {
      nome: "João Martins",
      email: "joao@example.com",
      telefone: "(41) 90000-1111",
      endereco: "Rua das Flores, 120"
    },
    {
      nome: "Carla Souza",
      email: "carla@example.com",
      telefone: "(41) 90000-2222",
      endereco: "Avenida Brasil, 250"
    },
    {
      nome: "Lucas Ferreira",
      email: "lucas@example.com",
      telefone: "(41) 90000-3333",
      endereco: "Rua Paraná, 85"
    }
  ];

  const clientes = [];

  for (const cliente of clientesDados) {
    const resultado = await prisma.cliente.upsert({
      where: { email: cliente.email },
      update: cliente,
      create: cliente
    });

    clientes.push(resultado);
  }

  // LIVROS
  const livrosDados = [
    {
      titulo: "Orgulho e Preconceito",
      autor: "Jane Austen",
      editora: "Martin Claret",
      genero: "Romance",
      preco: 39.90,
      quantidade: 10
    },
    {
      titulo: "A Garota no Trem",
      autor: "Paula Hawkins",
      editora: "Record",
      genero: "Suspense",
      preco: 42.90,
      quantidade: 8
    },
    {
      titulo: "A Menina que Roubava Livros",
      autor: "Markus Zusak",
      editora: "Intrínseca",
      genero: "Drama",
      preco: 35.90,
      quantidade: 12
    }
  ];

  const livros = [];

  for (const livro of livrosDados) {
    let resultado = await prisma.livro.findFirst({
      where: { titulo: livro.titulo }
    });

    if (!resultado) {
      resultado = await prisma.livro.create({
        data: livro
      });
    }

    livros.push(resultado);
  }

  // ESTOQUE
  for (const livro of livros) {
    const estoqueExistente = await prisma.estoque.findUnique({
      where: { livroId: livro.id }
    });

    if (!estoqueExistente) {
      await prisma.estoque.create({
        data: {
          livroId: livro.id,
          quantidade: livro.quantidade,
          tipoMovimentacao: "Entrada"
        }
      });
    }
  }

  // PEDIDOS
  const pedidosDados = [
    {
      data: new Date("2026-11-28T12:00:00.000Z"),
      valorTotal: 39.90,
      status: "Pendente"
    },
    {
      data: new Date("2026-11-29T12:00:00.000Z"),
      valorTotal: 42.90,
      status: "Concluído"
    },
    {
      data: new Date("2026-11-30T12:00:00.000Z"),
      valorTotal: 35.90,
      status: "Em andamento"
    }
  ];

  const pedidos = [];

  for (let i = 0; i < pedidosDados.length; i++) {
    const dados = pedidosDados[i];

    let pedido = await prisma.pedido.findFirst({
      where: {
        clienteId: clientes[i].id,
        data: dados.data
      }
    });

    if (!pedido) {
      pedido = await prisma.pedido.create({
        data: {
          ...dados,
          clienteId: clientes[i].id
        }
      });
    }

    pedidos.push(pedido);
  }

  // ITENS DOS PEDIDOS
  for (let i = 0; i < pedidos.length; i++) {
    await prisma.itemPedido.upsert({
      where: {
        pedidoId_livroId: {
          pedidoId: pedidos[i].id,
          livroId: livros[i].id
        }
      },
      update: {},
      create: {
        pedidoId: pedidos[i].id,
        livroId: livros[i].id,
        quantidade: 1,
        precoUnitario: livros[i].preco
      }
    });
  }

  // VENDAS
  for (let i = 0; i < pedidos.length; i++) {
    await prisma.venda.upsert({
      where: {
        pedidoId: pedidos[i].id
      },
      update: {},
      create: {
        pedidoId: pedidos[i].id,
        valor: pedidos[i].valorTotal,
        data: pedidos[i].data
      }
    });
  }

  // ENTREGAS
  const entregasDados = [
    {
      endereco: "Rua das Flores, 120",
      dataEntrega: new Date("2026-12-02T12:00:00.000Z"),
      status: "Em preparação"
    },
    {
      endereco: "Avenida Brasil, 250",
      dataEntrega: new Date("2026-12-03T12:00:00.000Z"),
      status: "Enviada"
    },
    {
      endereco: "Rua Paraná, 85",
      dataEntrega: new Date("2026-12-04T12:00:00.000Z"),
      status: "Pendente"
    }
  ];

  for (let i = 0; i < pedidos.length; i++) {
    await prisma.entrega.upsert({
      where: {
        pedidoId: pedidos[i].id
      },
      update: {},
      create: {
        pedidoId: pedidos[i].id,
        ...entregasDados[i]
      }
    });
  }

  console.log("Seed executado com sucesso!");
}

main()
  .catch((erro) => {
    console.error("Erro ao executar seed:", erro);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
