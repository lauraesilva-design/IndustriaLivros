
import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import routes from "./routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rotas do sistema
app.use(routes);

// ROTA NÃO ENCONTRADA
app.use((req: Request, res: Response) => {
  return res.status(404).json({
    erro: "Rota não encontrada."
  });
});

// TRATAMENTO DE ERROS
app.use((
  erro: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Erro interno do servidor:", erro);

  if (res.headersSent) {
    return next(erro);
  }

  return res.status(500).json({
    erro: "Erro interno do servidor."
  });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
