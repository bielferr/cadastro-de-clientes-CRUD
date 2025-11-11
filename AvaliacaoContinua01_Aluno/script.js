// Avaliação Contínua – Cadastro de Clientes
// VERSÃO DO ALUNO
// Objetivo: implementar as funções indicadas nos TODOs.

// -------------------- SELETORES --------------------
const form = document.querySelector("#form-cliente");
const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#email");
const inputCPF = document.querySelector("#cpf");
const inputTelefone = document.querySelector("#telefone");
const inputCidade = document.querySelector("#cidade");
const inputUF = document.querySelector("#uf");

const msgGlobal = document.querySelector("#msg-global");
const listaClientes = document.querySelector("#lista-clientes");

const btnSalvar = document.querySelector("#btn-salvar");
const btnCancelarEdicao = document.querySelector("#btn-cancelar-edicao");

// Erros
const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroCPF = document.querySelector("#erro-cpf");
const erroTelefone = document.querySelector("#erro-telefone");
const erroCidade = document.querySelector("#erro-cidade");
const erroUF = document.querySelector("#erro-uf");

// -------------------- ESTADO --------------------
const clientes = [];     // array de clientes
let cpfEmEdicao = null;  // quando for edição, guarda o CPF original

// -------------------- TODO 1: limpar erros --------------------
function limparErros() {
    [erroNome, erroEmail, erroCPF, erroTelefone, erroCidade, erroUF].forEach(e => e.textContent = "");
    [inputNome, inputEmail, inputCPF, inputTelefone, inputCidade, inputUF].forEach(i => i.classList.remove("is-error"));
}

// -------------------- TODO 2: mostrar mensagem global --------------------
function mostrarMensagemGlobal(texto, tipo = "") {
    msgGlobal.textContent = texto;
    msgGlobal.className = tipo === "erro" ? "msg-global erro" : "msg-global ok";
}

// -------------------- TODO 3: validar e-mail --------------------
function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// -------------------- TODO 4: validar CPF --------------------
function cpfValido(cpf) {
    return cpf.replace(/\D/g, "").length === 11;
}

// -------------------- TODO 5: já existe CPF? --------------------
function cpfJaCadastrado(cpf) {
    return clientes.some(c => c.cpf === cpf);
}

// -------------------- TODO 6: já existe e-mail? --------------------
function emailJaCadastrado(email, cpfDoProprio = null) {
    return clientes.some(c => c.email === email && c.cpf !== cpfDoProprio);
}

// -------------------- TODO 7: resetar form --------------------
function resetarFormulario() {
    form.reset();
    inputCPF.disabled = false;
    cpfEmEdicao = null;
    btnSalvar.textContent = "Cadastrar Cliente";
    btnCancelarEdicao.style.display = "none";
    mostrarMensagemGlobal("");
    limparErros();
}

// -------------------- MONTAR OBJETO CLIENTE --------------------
function montarClienteDoFormulario() {
    return {
        nome: inputNome.value.trim(),
        email: inputEmail.value.trim(),
        cpf: inputCPF.value.trim(),
        telefone: inputTelefone.value.trim(),
        cidade: inputCidade.value.trim(),
        uf: inputUF.value.trim()
    };
}

// -------------------- TODO 8: validar cliente --------------------
function validarCliente(cliente, modoEdicao = false) {
    limparErros();
    let ok = true;

    if (!cliente.nome) {
        erroNome.textContent = "Nome obrigatório";
        inputNome.classList.add("is-error");
        ok = false;
    }

    if (!emailValido(cliente.email)) {
        erroEmail.textContent = "E-mail inválido";
        inputEmail.classList.add("is-error");
        ok = false;
    }

    if (!cpfValido(cliente.cpf)) {
        erroCPF.textContent = "CPF inválido";
        inputCPF.classList.add("is-error");
        ok = false;
    }

    if (!cliente.uf) {
        erroUF.textContent = "UF obrigatória";
        inputUF.classList.add("is-error");
        ok = false;
    }

    if (!modoEdicao && cpfJaCadastrado(cliente.cpf)) {
        erroCPF.textContent = "CPF já cadastrado";
        inputCPF.classList.add("is-error");
        ok = false;
    }

    if (emailJaCadastrado(cliente.email, modoEdicao ? cpfEmEdicao : null)) {
        erroEmail.textContent = "E-mail já utilizado";
        inputEmail.classList.add("is-error");
        ok = false;
    }

    return ok;
}

// -------------------- RENDERIZAR LISTA --------------------
function renderizarClientes() {
    listaClientes.innerHTML = "";

    clientes.forEach((cliente) => {
        const li = document.createElement("li");
        li.className = "item-cliente";

        const info = document.createElement("div");
        info.className = "item-info";

        const nomeEl = document.createElement("span");
        nomeEl.className = "item-nome";
        nomeEl.textContent = cliente.nome;

        const metaEl = document.createElement("span");
        metaEl.className = "item-meta";
        const local = cliente.cidade
            ? `${cliente.cidade}${cliente.uf ? " - " + cliente.uf : ""}`
            : cliente.uf
                ? cliente.uf
                : "";
        metaEl.textContent = `${cliente.email} • CPF: ${cliente.cpf}${local ? " • " + local : ""}`;

        info.appendChild(nomeEl);
        info.appendChild(metaEl);

        const actions = document.createElement("div");
        actions.className = "item-actions";

        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Alterar";
        btnEdit.className = "btn-sm btn-edit";
        btnEdit.dataset.cpf = cliente.cpf;

        const btnRemove = document.createElement("button");
        btnRemove.textContent = "Remover";
        btnRemove.className = "btn-sm btn-remove";
        btnRemove.dataset.cpf = cliente.cpf;

        actions.appendChild(btnEdit);
        actions.appendChild(btnRemove);

        li.appendChild(info);
        li.appendChild(actions);

        listaClientes.appendChild(li);
    });
}




// -------------------- SUBMIT DO FORMULÁRIO --------------------
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const cliente = montarClienteDoFormulario();

    if (cpfEmEdicao === null) {
        if (!validarCliente(cliente, false)) return;
        clientes.push(cliente);
        renderizarClientes();
        resetarFormulario();
        mostrarMensagemGlobal("Cliente cadastrado com sucesso!", "ok");
    } else {
        cliente.cpf = cpfEmEdicao;
        if (!validarCliente(cliente, true)) return;

        const index = clientes.findIndex(c => c.cpf === cpfEmEdicao);
        clientes[index] = cliente;
        renderizarClientes();
        resetarFormulario();
        mostrarMensagemGlobal("Cliente atualizado com sucesso!", "ok");
    }
});

// -------------------- CLIQUE NA LISTA --------------------
listaClientes.addEventListener("click", (e) => {
    const btn = e.target;
    if (btn.tagName !== "BUTTON") return;

    const cpf = btn.dataset.cpf;
    if (!cpf) return;

    if (btn.classList.contains("btn-remove")) {
        const index = clientes.findIndex(c => c.cpf === cpf);
        clientes.splice(index, 1);
        renderizarClientes();
        mostrarMensagemGlobal("Cliente removido com sucesso!", "ok");
    }

    if (btn.classList.contains("btn-edit")) {
        const cliente = clientes.find(c => c.cpf === cpf);
        inputNome.value = cliente.nome;
        inputEmail.value = cliente.email;
        inputCPF.value = cliente.cpf;
        inputTelefone.value = cliente.telefone;
        inputCidade.value = cliente.cidade;
        inputUF.value = cliente.uf;

        inputCPF.disabled = true;
        btnSalvar.textContent = "Salvar Alterações";
        btnCancelarEdicao.style.display = "block";
        cpfEmEdicao = cpf;
    }
});

// -------------------- CANCELAR EDIÇÃO --------------------
btnCancelarEdicao.addEventListener("click", () => {
    resetarFormulario();
});

//#f3f4f6