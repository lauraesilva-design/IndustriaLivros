
const API_URL = "http://localhost:3001";

export async function api(
  rota: string,
  metodo: string = "GET",
  dados?: any
) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(`${API_URL}${rota}`, {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...(dados ? { body: JSON.stringify(dados) } : {})
  });

  const resultado = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(
      resultado.erro || "Erro ao conectar com o servidor."
    );
  }

  return resultado;
}

export default api;
