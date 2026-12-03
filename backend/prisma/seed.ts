import { PrismaClient } from "@prisma/client";
import type {
  Cliente,
  Livro as LivroModel,
  Pedido
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // SENHA DOS FUNCIONÁRIOS
  const senhaCriptografada = await bcrypt.hash("password", 10);

  // FUNCIONÁRIOS
  const funcionarios = [
    {
      nome: "Ana Silva",
      email: "ana@cpl.com",
      telefone: "41999990001",
      cargo: "Gerente"
    },
    {
      nome: "Pedro Santos",
      email: "pedro@cpl.com",
      telefone: "41999990002",
      cargo: "Funcionário"
    },
    {
      nome: "Maria Oliveira",
      email: "maria@cpl.com",
      telefone: "41999990003",
      cargo: "Funcionário"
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
      email: "joao@email.com",
      telefone: "41988880001",
      endereco: "Rua das Flores, 100"
    },
    {
      nome: "Carla Souza",
      email: "carla@email.com",
      telefone: "41988880002",
      endereco: "Avenida Brasil, 200"
    },
    {
      nome: "Lucas Ferreira",
      email: "lucas@email.com",
      telefone: "41988880003",
      endereco: "Rua Paraná, 300"
    }
  ];

  const clientes: Cliente[] = [];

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
      preco: 44.90,
      quantidade: 8
    },
    {
      titulo: "A Menina que Roubava Livros",
      autor: "Markus Zusak",
      editora: "Intrínseca",
      genero: "Drama",
      preco: 49.90,
      quantidade: 12
    }
  ];

  const livros: LivroModel[] = [];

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
    await prisma.estoque.upsert({
      where: { livroId: livro.id },
      update: {},
      create: {
        livroId: livro.id,
        quantidade: livro.quantidade,
        tipoMovimentacao: "Entrada"
      }
    });
  }

  // PEDIDOS
  const pedidosDados = [
    {
      data: new Date("2026-11-28T10:00:00"),
      valorTotal: 39.90,
      status: "Concluído"
    },
    {
      data: new Date("2026-11-29T14:00:00"),
      valorTotal: 44.90,
      status: "Pendente"
    },
    {
      data: new Date("2026-11-30T16:00:00"),
      valorTotal: 49.90,
      status: "Em andamento"
    }
  ];

  const pedidos: Pedido[] = [];

  for (let i = 0; i < pedidosDados.length; i++) {
    const dados = pedidosDados[i]!;
    const cliente = clientes[i]!;

    let pedido = await prisma.pedido.findFirst({
      where: {
        clienteId: cliente.id,
        data: dados.data
      }
    });

    if (!pedido) {
      pedido = await prisma.pedido.create({
        data: {
          clienteId: cliente.id,
          data: dados.data,
          valorTotal: dados.valorTotal,
          status: dados.status
        }
      });
    }

    pedidos.push(pedido);
  }

  // ITENS DOS PEDIDOS
  for (let i = 0; i < pedidos.length; i++) {
    const pedido = pedidos[i]!;
    const livro = livros[i]!;

    await prisma.itemPedido.upsert({
      where: {
        pedidoId_livroId: {
          pedidoId: pedido.id,
          livroId: livro.id
        }
      },
      update: {},
      create: {
        pedidoId: pedido.id,
        livroId: livro.id,
        quantidade: 1,
        precoUnitario: livro.preco
      }
    });
  }

  // VENDAS
  for (let i = 0; i < pedidos.length; i++) {
    const pedido = pedidos[i]!;

    await prisma.venda.upsert({
      where: {
        pedidoId: pedido.id
      },
      update: {},
      create: {
        pedidoId: pedido.id,
        valor: pedido.valorTotal,
        data: pedido.data
      }
    });
  }

  // ENTREGAS
  const entregasDados = [
    {
      endereco: "Rua das Flores, 100",
      dataEntrega: new Date("2026-12-02T10:00:00"),
      status: "Entregue"
    },
    {
      endereco: "Avenida Brasil, 200",
      dataEntrega: new Date("2026-12-03T14:00:00"),
      status: "Pendente"
    },
    {
      endereco: "Rua Paraná, 300",
      dataEntrega: new Date("2026-12-04T16:00:00"),
      status: "Pendente"
    }
  ];

  for (let i = 0; i < pedidos.length; i++) {
    const pedido = pedidos[i]!;
    const entrega = entregasDados[i]!;

    await prisma.entrega.upsert({
      where: {
        pedidoId: pedido.id
      },
      update: {},
      create: {
        pedidoId: pedido.id,
        endereco: entrega.endereco,
        dataEntrega: entrega.dataEntrega,
        status: entrega.status
      }
    });
  }

  console.log("Seed executado com sucesso!");
}

main()
  .catch((erro) => {
    console.error("Erro ao executar o seed:", erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });