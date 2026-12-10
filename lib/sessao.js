import { scryptSync, randomBytes, timingSafeEqual, createHmac } from "node:crypto";

export const NOME_COOKIE = "sessao";
export const DURACAO_SEGUNDOS = 7 * 24 * 60 * 60; // 7 dias

// Embaralha a senha com um "sal" aleatório. Guardado como "sal:hash" (hex).
export function gerarHashSenha(senha) {
  const sal = randomBytes(16).toString("hex");
  const hash = scryptSync(senha, sal, 64).toString("hex");
  return `${sal}:${hash}`;
}

// Confere a senha digitada contra o "sal:hash" guardado.
export function conferirSenha(senha, guardado) {
  const [sal, hash] = String(guardado ?? "").split(":");
  // Hash incompleto ou colado errado nunca libera o acesso.
  if (!sal || !/^[0-9a-f]{128}$/i.test(hash ?? "")) return false;
  const esperado = Buffer.from(hash, "hex");
  const recebido = scryptSync(senha, sal, esperado.length);
  return timingSafeEqual(recebido, esperado);
}

function assinar(texto) {
  return createHmac("sha256", process.env.SESSION_SECRET).update(texto).digest("hex");
}

// Cria o valor do cookie: "dados.assinatura". Os dados (usuário, papel e prazo)
// vão em base64url e são assinados, então ninguém consegue trocar o papel.
export function criarSessao(usuario, papel, agoraMs = Date.now()) {
  const prazo = agoraMs + DURACAO_SEGUNDOS * 1000;
  const dados = Buffer.from(JSON.stringify({ usuario, papel, prazo })).toString("base64url");
  return `${dados}.${assinar(dados)}`;
}

// Devolve { usuario, papel } se o cookie foi assinado por nós e não expirou; senão, null.
// Sem chave configurada ou em formato antigo: recusa.
export function lerSessaoDoCookie(valor, agoraMs = Date.now()) {
  if (!process.env.SESSION_SECRET || !valor) return null;
  const [dados, assinatura] = String(valor).split(".");
  if (!dados || !assinatura) return null;
  const esperada = Buffer.from(assinar(dados));
  const recebida = Buffer.from(assinatura);
  if (esperada.length !== recebida.length || !timingSafeEqual(esperada, recebida)) return null;
  try {
    const { usuario, papel, prazo } = JSON.parse(Buffer.from(dados, "base64url").toString());
    if (!usuario || !["admin", "usuario"].includes(papel) || !(prazo > agoraMs)) return null;
    return { usuario, papel };
  } catch {
    return null;
  }
}

export function sessaoDoCookieValida(valor, agoraMs = Date.now()) {
  return lerSessaoDoCookie(valor, agoraMs) !== null;
}

// Usado em páginas e ações: quem está logado? ({ usuario, papel } ou null)
export async function lerSessao() {
  const { cookies } = await import("next/headers");
  const jar = await cookies();
  return lerSessaoDoCookie(jar.get(NOME_COOKIE)?.value);
}

export async function sessaoValida() {
  return (await lerSessao()) !== null;
}
