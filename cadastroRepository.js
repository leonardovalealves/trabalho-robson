import { conection } from "./connection.js";

export async function criarCadastro() {
    const comando = `
      INSERT INTO cadastro
      (nome)
      VALUES
      (?)
    `
  
    const [info] = await conection.query(comando, [nome])
    return info
  };