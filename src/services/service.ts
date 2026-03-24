import { LivroRepository } from "../repositories/repository";

export class LivroService {
  constructor(private livroRepository: LivroRepository) {}

  async listarLivros() {
    return await this.livroRepository.listarLivros();
  }

  async criarLivro(titulo: string, autor: string, isbn: string, ano_publicacao: number, editora_id: number) {
    if (!titulo || !autor || !isbn || !ano_publicacao || !editora_id) {
      throw new Error("Todos os campos são obrigatórios");
    }

    return await this.livroRepository.criarLivro(titulo, autor, isbn, ano_publicacao, editora_id);
  }

  async atualizarLivro(id: string, titulo: string, autor: string, isbn: string, ano_publicacao: number, editora_id: number) {
    if (!titulo || !autor || !isbn || !ano_publicacao || !editora_id) {
      throw new Error("Todos os campos são obrigatórios");
    }

    const livroExistente = await this.livroRepository.buscarLivroPorId(id);

    if (!livroExistente) {
      return null;
    }

    return await this.livroRepository.atualizarLivro(id, titulo, autor, isbn, ano_publicacao, editora_id);
  }

  async deletarLivro(id: string) {
    const livroExistente = await this.livroRepository.buscarLivroPorId(id);

    if (!livroExistente) {
      return null;
    }

    return await this.livroRepository.deletarLivro(id);
  }

    async buscarLivroPorId(id: string) {      
        return await this.livroRepository.buscarLivroPorId(id);
    }
}


