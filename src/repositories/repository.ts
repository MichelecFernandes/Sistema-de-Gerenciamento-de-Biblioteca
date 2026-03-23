import { pool } from "../database/connection_database";

export class LivroRepository {
    async listarLivros() {
        const resultado = await pool.query("SELECT * FROM livro");
        return resultado.rows;
    }

    async criarLivro(titulo: string, autor: string, ano_publicacao: number) {
        const resultado = await pool.query(
            "INSERT INTO livro (titulo, autor, ano_publicacao) VALUES ($1, $2, $3) RETURNING *",
            [titulo, autor, ano_publicacao]
        );

        return resultado.rows[0];
    }

    async atualizarLivro(id: string, titulo: string, autor: string, ano_publicacao: number) {
        const resultado = await pool.query(
            "UPDATE livro SET titulo = $1, autor = $2, ano_publicacao = $3 WHERE id = $4 RETURNING *",
            [titulo, autor, ano_publicacao, id]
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
        const resultado = await pool.query("SELECT * FROM livro WHERE id = $1", [id]);
        return resultado.rows[0];
    }

}
