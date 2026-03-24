import { Request, Response } from "express";
import { LivroRepository } from "../repositories/repository";
import { LivroService } from "../services/service";

const livroRepository = new LivroRepository();
const livroService = new LivroService(livroRepository);

export const listarLivros = async (req: Request, res: Response) => {
    try {
        const livros = await livroService.listarLivros();
        res.json(livros);
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao listar livros" });
    }
}

export const criarLivro = async (req: Request, res: Response) => {
    const { titulo, autor, isbn, ano_publicacao, editora_id } = req.body;

    try {
        const livro = await livroService.criarLivro(titulo, autor, isbn, ano_publicacao, editora_id);
        res.status(201).json(livro);
    } catch (error) {
        console.error(error);

        if (error instanceof Error) {
            return res.status(400).json({ mensagem: error.message });
        }

        res.status(500).json({ mensagem: "Erro ao adicionar livro" });
    }
};


export const atualizarLivro = async (req: Request, res: Response) => {
    const id = String(req.params.id);
    const { titulo, autor, isbn, ano_publicacao, editora_id } = req.body;

    try {
        const livro = await livroService.atualizarLivro(id, titulo, autor, isbn, ano_publicacao, editora_id);

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }

        res.json(livro);
    } catch (error) {
        console.error(error);

        if (error instanceof Error) {
            return res.status(400).json({ mensagem: error.message });
        }

        res.status(500).json({ mensagem: "Erro ao atualizar livro" });
    }
};

export const deletarLivro = async (req: Request, res: Response) => {
    const id = String(req.params.id);

    try {
        const livro = await livroService.deletarLivro(id);

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }

        res.json({ mensagem: "Livro deletado com sucesso" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: "Erro ao deletar livro" });
    }
};


export const buscarLivroPorId = async (req: Request, res: Response) => {
    const id = String(req.params.id);

    try {
        const livro = await livroService.buscarLivroPorId(id);

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }

        res.json(livro);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: "Erro ao buscar livro" });
    }
};