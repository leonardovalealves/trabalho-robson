import { cadastrar } from "./cadastroController.js";

export function adicionarRotas(api) {
  api.post("/cadastro", cadastrar);
}