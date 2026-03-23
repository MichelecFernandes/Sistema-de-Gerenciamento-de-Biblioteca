import { Request, Response } from "express";
import { LivroRepository } from "../repositories/repository";

const livroRepository = new LivroRepository();

export const listarLivros = async (req: Request, res: Response) => {
  try {
    const livros = await livroRepository.listarLivros();
    res.json(livros);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao buscar livros" });
  }
};

export const criarLivro = async (req: Request, res: Response) => {
  const { titulo, autor, ano_publicacao } = req.body;

  try {
    const livro = await livroRepository.criarLivro(titulo, autor, ano_publicacao);
    res.status(201).json(livro);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao adicionar livro" });
  }
};
export const atualizarLivro = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { titulo, autor, ano_publicacao } = req.body;

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ mensagem: "Id inválido" });
  }

  try {
    const livro = await livroRepository.atualizarLivro(id, titulo, autor, ano_publicacao);

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(livro);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao atualizar livro" });
  }
};


export const deletarLivro = async (req: Request, res: Response) => {
  const id  = String(req.params.id);

  try {
    const livro = await livroRepository.deletarLivro(id);

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json({ mensagem: "Livro deletado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensagem: "Erro ao deletar livro" });
  }
};
