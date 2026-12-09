// Gera a senha embaralhada (hash) e uma chave de sessão para o .env.local.
// Uso: node scripts/gerar-senha.mjs
// A senha é digitada aqui no terminal (não aparece na tela) e nunca é gravada.
import { randomBytes } from "node:crypto";
import { gerarHashSenha } from "../lib/sessao.js";

function pedirSenhaOculta(pergunta) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(pergunta);
    stdin.setRawMode?.(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let senha = "";
    const aoDigitar = (tecla) => {
      for (const c of tecla) {
        if (c === "\r" || c === "\n") {
          stdin.setRawMode?.(false);
          stdin.pause();
          stdin.removeListener("data", aoDigitar);
          stdout.write("\n");
          return resolve(senha);
        }
        if (c === "\u0003") process.exit(1); // Ctrl+C
        if (c === "\u007f" || c === "\b") senha = senha.slice(0, -1);
        else senha += c;
      }
    };
    stdin.on("data", aoDigitar);
  });
}

const senha = await pedirSenhaOculta("Digite a nova senha: ");
const repetir = await pedirSenhaOculta("Repita a senha: ");

if (senha.length < 8) {
  console.error("A senha precisa ter pelo menos 8 caracteres.");
  process.exit(1);
}
if (senha !== repetir) {
  console.error("As senhas não são iguais. Tente de novo.");
  process.exit(1);
}

console.log("\nCole estas linhas no seu .env.local (e escolha o seu usuário):\n");
console.log("ADMIN_USUARIO=escolha-seu-usuario");
console.log(`ADMIN_SENHA_HASH=${gerarHashSenha(senha)}`);
console.log(`SESSION_SECRET=${randomBytes(32).toString("hex")}`);
