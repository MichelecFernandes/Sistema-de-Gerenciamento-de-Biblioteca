import express from "express";
import livroRoutes from "./routes/routes";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API da biblioteca funcionando!");
});

app.use(livroRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
