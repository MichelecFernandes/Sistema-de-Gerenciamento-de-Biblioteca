import { Router } from "express";
import {
  listarLivros,
  criarLivro,
  atualizarLivro,
  deletarLivro, 
  buscarLivroPorId
} from "../controllers/controller";

const router = Router();

router.get("/livros", listarLivros);
router.post("/livros", criarLivro);
router.put("/livros/:id", atualizarLivro);
router.delete("/livros/:id", deletarLivro);
router.get("/livros/:id", buscarLivroPorId);

export default router;
