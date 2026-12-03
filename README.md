📚 CPL – Central de Página e Literatura
1. Sobre a empresa
CPL – Central de Página e Literatura é uma indústria de livros que atende livrarias, escolas e parceiros comerciais, trabalhando com a produção e distribuição de obras literárias.

2. Logo do projeto
![logotipo](./frontend/src/images/logo.jpg).

3. Sobre o sistema
O CPL Gestão é um sistema desenvolvido para facilitar a administração de uma indústria de livros, permitindo gerenciar produtos, estoque, clientes, pedidos, vendas e entregas em uma única plataforma.

4. Problema que pretende resolver
A indústria enfrenta dificuldades para organizar e controlar informações relacionadas aos livros, estoque, clientes, pedidos e entregas. A falta de centralização desses dados pode gerar erros, atrasos e dificuldades no gerenciamento das atividades.

O CPL Gestão busca solucionar esses problemas por meio de uma plataforma que centraliza as informações e facilita o controle das operações da empresa.

5. Objetivo do sistema
Organizar e otimizar os processos da indústria, reduzindo erros, facilitando o gerenciamento das informações e melhorando a comunicação com clientes e parceiros comerciais.

6. Público-alvo
O sistema é destinado aos funcionários e administradores da CPL, responsáveis pelo gerenciamento das atividades da empresa, além de atender às necessidades comerciais relacionadas a livrarias, escolas e parceiros comerciais.

7. Principais funcionalidades
Cadastro e gerenciamento de funcionários.

Cadastro e consulta de livros.

Controle de estoque.

Cadastro de clientes e parceiros.

Registro e acompanhamento de pedidos.

Controle de entregas.

Relatórios de vendas e estoque.

8. Tecnologias utilizadas
Frontend: React, TypeScript e Tailwind CSS.

Backend: Node.js, TypeScript e Express.

Banco de dados: SQLite.

ORM: Prisma.

Autenticação: JWT e Bcrypt.

Prototipação: Figma.

Versionamento: Git e GitHub.

Testes: Postman.


9. Integrantes
Patricia
Camila
Laura


10. Como executar o projeto

Pré-requisitos

- Node.js instalado.
- Git instalado.
- Visual Studio Code ou outro editor de código.

# 1. Clonar o repositório

```bash
git clone https://github.com/lauraesilva-design/IndustriaLivros.git
```

Entre na pasta do projeto:

```bash
cd IndustriaLivros
```

# 2. Configurar e iniciar o Backend

Abra um terminal e execute:

```bash
cd backend
npm install
```

Configure o arquivo `.env` com a conexão do banco de dados SQLite e a chave JWT.

Execute as migrações do banco de dados:

```bash
npx prisma migrate dev
```

Inicie o servidor:

```bash
npm run dev
```

O backend será iniciado na porta 3001.

# 3. Configurar e iniciar o Frontend

Abra outro terminal e execute:

```bash
cd frontend
npm install
```

Inicie o frontend:

```bash
npm start
```

# 4. Acessar o sistema

Após iniciar o backend e o frontend, acesse o endereço exibido no terminal do frontend pelo navegador.

**Importante:** mantenha os dois terminais abertos enquanto estiver utilizando o sistema.

