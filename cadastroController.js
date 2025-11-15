import * as repo from './cadastroRepository.js';
import { Router } from "express";
const endpoints = Router();


endpoints.post('/cadastro', async (req, resp) => {
  let novoCadastro = req.body;

  let id = await repo.criarCadastro(novoCadastro);
  resp.send({ novoId: id });
})