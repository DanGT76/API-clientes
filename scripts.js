const API_URL = "https://crudcrud.com/api/938757647b9344739f1bf940ea574230/clientes";

// Selecionar elementos
const form = document.getElementById("clienteForm");
const lista = document.getElementById("listaClientes");

// Exibir mensagens de erro na tela
function mostrarErro(msg) {
  const erroDiv = document.getElementById("erro");
  erroDiv.textContent = msg;
  erroDiv.style.display = "block";
  setTimeout(() => (erroDiv.style.display = "none"), 4000);
}

// Função para buscar clientes
async function carregarClientes() {
  lista.innerHTML = ""; // limpa lista
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(
        `Erro ${response.status} - Verifique se sua URL do CrudCrud ainda é válida`
      );
    }

    const clientes = await response.json();

    clientes.forEach((cliente) => {
      const li = document.createElement("li");
      li.textContent = `${cliente.nome} - ${cliente.email}`;

      // botão excluir
      const btn = document.createElement("button");
      btn.textContent = "Excluir";
      btn.onclick = () => excluirCliente(cliente._id);

      li.appendChild(btn);
      lista.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao carregar clientes:", error);
    mostrarErro("Não foi possível carregar clientes. Gere um novo endpoint.");
  }
}

// Função para cadastrar cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email }),
    });

    if (!response.ok) {
      throw new Error(
        `Erro ${response.status} - Endpoint pode ter expirado no CrudCrud`
      );
    }

    form.reset();
    carregarClientes();
  } catch (error) {
    console.error("Erro ao cadastrar cliente:", error);
    mostrarErro("Erro ao cadastrar. Verifique o endpoint.");
  }
});

// Função para excluir cliente
async function excluirCliente(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!response.ok) {
      throw new Error("Erro ao excluir cliente");
    }

    carregarClientes();
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    mostrarErro("Erro ao excluir cliente.");
  }
}

// Inicializa carregando clientes
carregarClientes();
