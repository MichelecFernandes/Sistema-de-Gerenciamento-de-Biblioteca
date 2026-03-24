import { pool } from "../database/connection_database";

export class LivroRepository {
    async listarLivros() {
        const resultado = await pool.query("SELECT * FROM livro");
        return resultado.rows;
    }

    async criarLivro(titulo: string, autor: string, isbn: string, ano_publicacao: number, editora_id: number) {
        const resultado = await pool.query(
            "INSERT INTO livro (titulo, autor, isbn, ano_publicacao, editora_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [titulo, autor, isbn, ano_publicacao, editora_id]
        );

        return resultado.rows[0];
    }

    async atualizarLivro(id: string, titulo: string, autor: string, isbn: string, ano_publicacao: number, editora_id: number) {
        const resultado = await pool.query(
            "UPDATE livro SET titulo = $1, autor = $2, isbn = $3, ano_publicacao = $4, editora_id = $5 WHERE id = $6 RETURNING *",
            [titulo, autor, isbn, ano_publicacao, editora_id, id]
        );

        return resultado.rows[0];
    }

    async deletarLivro(id: string) {
        const resultado = await pool.query(
            "DELETE FROM livro WHERE id = $1 RETURNING *",
            [id]
        );

        return resultado.rows[0];
    }

    async buscarLivroPorId(id: string) {
        const resultado = await pool.query(
            "SELECT * FROM livro WHERE id = $1",
            [id]
        );

        return resultado.rows[0];
    }

}
