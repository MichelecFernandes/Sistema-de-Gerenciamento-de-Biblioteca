import { Request, Response } from "express";
import { pool } from "../database/connection_database";

export const listarLivros = async (req: Request, res: Response) => {
  try {
    const resultado = await pool.query("SELECT * FROM livro");
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao buscar livros" });
  }
};

export const criarLivro = async (req: Request, res: Response) => {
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
};

export const atualizarLivro = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, autor, ano_publicacao } = req.body;

  try {
    const resultado = await pool.query(
      "UPDATE livro SET titulo = $1, autor = $2, ano_publicacao = $3 WHERE id = $4 RETURNING *",
      [titulo, autor, ano_publicacao, id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao atualizar livro" });
  }
};

export const deletarLivro = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const resultado = await pool.query(
      "DELETE FROM livro WHERE id = $1 RETURNING *",
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json({ mensagem: "Livro deletado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao deletar livro" });
  }
};
