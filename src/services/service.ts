import { LivroRepository } from "../repositories/repository";

export class LivroService {
  constructor(private livroRepository: LivroRepository) {}

  async listarLivros() {
    return await this.livroRepository.listarLivros();
  }

  async criarLivro(titulo: string, autor: string, ano_publicacao: number) {
    if (!titulo || !autor || !ano_publicacao) {
      throw new Error("Todos os campos são obrigatórios");
    }

    return await this.livroRepository.criarLivro(titulo, autor, ano_publicacao);
  }

  async atualizarLivro(id: string, titulo: string, autor: string, ano_publicacao: number) {
    if (!titulo || !autor || !ano_publicacao) {
      throw new Error("Todos os campos são obrigatórios");
    }

    const livroExistente = await this.livroRepository.buscarLivroPorId(id);

    if (!livroExistente) {
      return null;
    }

    return await this.livroRepository.atualizarLivro(id, titulo, autor, ano_publicacao);
  }

  async deletarLivro(id: string) {
    const livroExistente = await this.livroRepository.buscarLivroPorId(id);

    if (!livroExistente) {
      return null;
    }

    return await this.livroRepository.deletarLivro(id);
  }
}
