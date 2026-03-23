import express from "express";
import { pool } from "./database/connection_database";

const app = express();
const PORT = 3000;

app.use(express.json());


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("API da biblioteca funcionando!");
});

app.get("/livros", async (req, res) => {
  try {
    const resultado = await pool.query("SELECT * FROM livro");
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao buscar livros" });
  }
});

app.post("/livros", async (req, res) => {
  const { titulo, autor, ano_publicacao } = req.body;
  try {
    const resultado = await pool.query(
      "INSERT INTO livro (titulo, autor, ano_publicacao) VALUES ($1, $2, $3) RETURNING *",
      [titulo, autor, ano_publicacao]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao adicionar livro" });
  }
});


